import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';

interface AiEstimatorFabProps {
  onClick: () => void;
}

export const AiEstimatorFab: React.FC<AiEstimatorFabProps> = ({ onClick }) => {
  return (
    <div className="hidden md:flex fixed bottom-6 right-6 z-40 items-center gap-2 group">
      <button
        type="button"
        onClick={onClick}
        aria-label="Open AI Syllabus Estimator powered by Server-side OCR and Groq Fast AI"
        className="relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#171717] text-white shadow-[0_8px_24px_rgba(0,0,0,0.18)] border border-white/15 hover:border-[#4778F5]/70 hover:bg-[#1E1E22] active:scale-95 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4778F5]"
      >
        <div className="w-6 h-6 rounded-full bg-[#4778F5] text-white flex items-center justify-center shrink-0">
          <Sparkles className="w-3.5 h-3.5" />
        </div>

        <div className="flex flex-col text-left">
          <span className="text-xs font-bold tracking-tight text-white flex items-center gap-1 whitespace-nowrap">
            <span>AI Syllabus Quote</span>
            <ArrowUpRight className="w-3 h-3 text-[#4778F5] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </span>
          <span className="text-[10px] text-[#A1A1AA] whitespace-nowrap">
            Groq Fast AI · Server OCR
          </span>
        </div>
      </button>
    </div>
  );
};
