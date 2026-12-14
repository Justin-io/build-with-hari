import mammoth from 'mammoth';
import { extractText as extractPdfText } from 'unpdf';
import { logger } from './logger';

export type OcrExtractionMethod =
  | 'tesseract-ocr-js'
  | 'unpdf-text-extraction'
  | 'mammoth-docx-extraction'
  | 'utf8-text-decode'
  | 'manual-notes-only';

export interface OcrExtractionResult {
  text: string;
  method: OcrExtractionMethod;
  charCount: number;
  fileName: string;
}

const MAX_DECODED_BYTES = 10 * 1024 * 1024; // 10 MB strict limit
const MAX_EXTRACTED_CHARS = 22000;
const OCR_TIMEOUT_MS = 25000;

const ALLOWED_EXTENSIONS = new Set([
  '.pdf',
  '.docx',
  '.doc',
  '.txt',
  '.md',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
]);

const IMAGE_EXTENSIONS = new Set(['.png', '.jpg', '.jpeg', '.webp']);

function getLowerExtension(fileName?: string): string {
  if (!fileName) return '';
  const lastDot = fileName.lastIndexOf('.');
  return lastDot >= 0 ? fileName.slice(lastDot).toLowerCase() : '';
}

/**
 * Strips script blocks, non-printable control characters, and normalizes whitespace
 * so extracted OCR text is safe to pass as untrusted syllabus data to Groq.
 */
export function sanitizeExtractedText(raw: string): string {
  const withoutScripts = raw.replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, ' ');
  const withoutControls = withoutScripts.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ');
  const normalized = withoutControls
    .replace(/\r\n/g, '\n')
    .replace(/[ \t]{2,}/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (normalized.length > MAX_EXTRACTED_CHARS) {
    return normalized.slice(0, MAX_EXTRACTED_CHARS);
  }
  return normalized;
}

/**
 * Runs pure JavaScript OCR in memory using Tesseract.js.
 * Raw image buffers are never written to disk or sent to third-party LLM servers.
 */
async function runTesseractImageOcr(buffer: Buffer, traceId?: string): Promise<string> {
  const { createWorker } = await import('tesseract.js');
  const worker = await createWorker('eng');

  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    const ocrPromise = worker.recognize(buffer).then((result) => result.data?.text || '');
    const timeoutPromise = new Promise<string>((_, reject) => {
      timer = setTimeout(() => {
        reject(new Error('Server-side OCR timed out after 25 seconds. Please upload a clearer image or PDF.'));
      }, OCR_TIMEOUT_MS);
    });

    const text = await Promise.race([ocrPromise, timeoutPromise]);
    return sanitizeExtractedText(text);
  } catch (err: any) {
    logger.warn('Tesseract.js server-side OCR failed', {
      traceId,
      error: err?.message,
    });
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
    await worker.terminate().catch(() => undefined);
  }
}

/**
 * Extracts text strictly in memory from uploaded student documents (PDF, DOCX, TXT, MD, or Image via Tesseract.js OCR).
 * Never stores files on disk and never returns raw binary payloads.
 */
export async function extractDocumentTextInMemory(
  params: {
    fileData?: string;
    fileName?: string;
    mimeType?: string;
  },
  traceId?: string
): Promise<OcrExtractionResult | null> {
  const { fileData, fileName, mimeType } = params;
  if (!fileData) {
    return null;
  }

  const safeName = fileName || 'uploaded-document';
  const ext = getLowerExtension(safeName);
  const lowerMime = (mimeType || '').toLowerCase();

  // Strip optional data URI prefix if caller provided one
  const cleanBase64 = fileData.includes(',') ? fileData.split(',')[1] : fileData;
  const buffer = Buffer.from(cleanBase64, 'base64');

  if (buffer.byteLength === 0) {
    throw Object.assign(new Error('Uploaded file appears empty. Please try another file or enter notes.'), {
      statusCode: 400,
    });
  }

  if (buffer.byteLength > MAX_DECODED_BYTES) {
    throw Object.assign(new Error('Uploaded file exceeds the 10MB limit.'), {
      statusCode: 400,
    });
  }

  const isKnownMime =
    lowerMime.includes('pdf') ||
    lowerMime.includes('wordprocessingml') ||
    lowerMime.includes('msword') ||
    lowerMime.startsWith('text/') ||
    lowerMime.startsWith('image/');

  if (ext && !ALLOWED_EXTENSIONS.has(ext) && !isKnownMime) {
    throw Object.assign(
      new Error('Unsupported file type. Supported formats: PDF, DOCX, TXT, MD, PNG, JPG, WEBP.'),
      { statusCode: 400 }
    );
  }

  // 1. Image OCR via server-side Tesseract.js
  if (IMAGE_EXTENSIONS.has(ext) || lowerMime.startsWith('image/')) {
    logger.info('Running server-side JS OCR (Tesseract.js) in memory', {
      traceId,
      fileName: safeName,
      bytes: buffer.byteLength,
    });
    const text = await runTesseractImageOcr(buffer, traceId);
    return {
      text,
      method: 'tesseract-ocr-js',
      charCount: text.length,
      fileName: safeName,
    };
  }

  // 2. PDF text extraction via unpdf (pure JS, in-memory)
  if (ext === '.pdf' || lowerMime.includes('pdf')) {
    logger.info('Running server-side JS PDF extraction (unpdf) in memory', {
      traceId,
      fileName: safeName,
      bytes: buffer.byteLength,
    });
    const pdfResult = await extractPdfText(new Uint8Array(buffer), { mergePages: true });
    const rawPdfText = Array.isArray(pdfResult.text) ? pdfResult.text.join('\n') : String(pdfResult.text || '');
    const text = sanitizeExtractedText(rawPdfText);
    return {
      text,
      method: 'unpdf-text-extraction',
      charCount: text.length,
      fileName: safeName,
    };
  }

  // 3. Word DOCX / DOC extraction via mammoth (in-memory)
  if (ext === '.docx' || ext === '.doc' || lowerMime.includes('wordprocessingml') || lowerMime.includes('msword')) {
    logger.info('Running server-side DOCX extraction (mammoth) in memory', {
      traceId,
      fileName: safeName,
      bytes: buffer.byteLength,
    });
    const docxResult = await mammoth.extractRawText({ buffer });
    const text = sanitizeExtractedText(docxResult.value || '');
    return {
      text,
      method: 'mammoth-docx-extraction',
      charCount: text.length,
      fileName: safeName,
    };
  }

  // 4. Plain text / Markdown decode
  const text = sanitizeExtractedText(buffer.toString('utf-8'));
  return {
    text,
    method: 'utf8-text-decode',
    charCount: text.length,
    fileName: safeName,
  };
}
