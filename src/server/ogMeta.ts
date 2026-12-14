import type { Request } from 'express';

export const DEFAULT_SITE_ORIGIN = 'https://build-with-hari.vercel.app';
export const WHATSAPP_OG_IMAGE_PATH = '/og-offer-preview.jpg?v=2';

/**
 * Resolves the public HTTPS origin from an incoming Express request (supporting Cloud Run / reverse proxies).
 * Returns null for localhost/internal origins so static canonical defaults stay intact during local testing,
 * unless explicitly forced via APP_URL.
 */
export function resolveRequestOrigin(req: Pick<Request, 'headers' | 'protocol'>): string | null {
  const rawHost = (req.headers['x-forwarded-host'] || req.headers.host || '').toString().split(',')[0].trim();

  const isLocal =
    !rawHost ||
    rawHost.startsWith('localhost') ||
    rawHost.startsWith('127.0.0.1') ||
    rawHost.startsWith('0.0.0.0');

  if (!isLocal) {
    const rawProto = (req.headers['x-forwarded-proto'] || req.protocol || 'https')
      .toString()
      .split(',')[0]
      .trim()
      .toLowerCase();
    const proto = rawProto === 'http' ? 'http' : 'https';
    return `${proto}://${rawHost}`;
  }

  const envOrigin = process.env.APP_URL?.trim();
  if (envOrigin && /^https?:\/\//i.test(envOrigin)) {
    return envOrigin.replace(/\/$/, '');
  }

  return rawHost ? `http://${rawHost}` : null;
}

/**
 * Rewrites hardcoded static canonical / OpenGraph / Twitter origins in index.html
 * so social crawlers (WhatsApp, Facebook, X, LinkedIn, Telegram) always receive
 * absolute URLs matching the live domain being shared.
 */
export function rewriteHtmlOrigin(html: string, liveOrigin: string | null): string {
  if (!liveOrigin || liveOrigin === DEFAULT_SITE_ORIGIN) {
    return html;
  }

  const normalizedOrigin = liveOrigin.replace(/\/$/, '');
  return html.split(DEFAULT_SITE_ORIGIN).join(normalizedOrigin);
}
