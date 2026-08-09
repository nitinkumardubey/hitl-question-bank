import React from 'react';
import { PaperMetadata } from '../types';
import { CheckCircle2, FileCheck2, Share2, Sparkles, AlertCircle } from 'lucide-react';

interface AuditHeaderBarProps {
  paper: PaperMetadata;
  onApproveAll: () => void;
  onOpenExportModal: () => void;
  onGoBack: () => void;
}

export const AuditHeaderBar: React.FC<AuditHeaderBarProps> = ({
  paper,
  onApproveAll,
  onOpenExportModal,
  onGoBack,
}) => {
  const approvedCount = paper.questions.filter((q) => q.isApproved).length;
  const totalCount = paper.questions.length;
  const progressPercent = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 0;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-5 shadow-2xs space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        
        {/* Paper Title & Metadata */}
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-lg font-bold text-slate-900 font-display">{paper.examName}</h1>
            <span className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-semibold rounded-md border border-slate-200">
              {paper.year}
            </span>
            <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-md border border-indigo-200/60">
              {paper.shiftSet}
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-1 flex items-center gap-2 font-medium">
            <span>File: <strong className="text-slate-800">{paper.fileName}</strong></span>
            <span>•</span>
            <span>Date Processed: {paper.uploadDate}</span>
          </p>
        </div>

        {/* Audit Stats */}
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-emerald-50/80 border border-emerald-200 text-emerald-950 rounded-lg text-xs font-semibold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
            <div>
              <div className="text-[10px] uppercase text-emerald-700 font-bold tracking-wider">Audit Status</div>
              <div className="text-xs text-emerald-900 font-bold">
                {paper.extractedCount} / {paper.totalQuestionsDetected} Extracted
              </div>
            </div>
          </div>

          <div className="px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-xs font-semibold text-center">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Approved</div>
            <div className="text-indigo-600 font-bold text-xs">{approvedCount} / {totalCount} Qs</div>
          </div>
        </div>

        {/* Global Action Buttons */}
        <div className="flex items-center gap-2">
          {approvedCount < totalCount && (
            <button
              onClick={onApproveAll}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold rounded-lg border border-slate-200 transition-colors flex items-center gap-1.5"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-slate-600" />
              <span>Approve All</span>
            </button>
          )}

          <button
            onClick={onOpenExportModal}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-2xs transition-all flex items-center gap-1.5"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Export to Google Docs</span>
          </button>
        </div>

      </div>

      {/* Progress Bar */}
      <div className="space-y-1 pt-1">
        <div className="flex justify-between text-[11px] font-semibold text-slate-600">
          <span>Human-in-the-Loop Validation</span>
          <span className="text-indigo-600 font-bold">{progressPercent}%</span>
        </div>
        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden border border-slate-200">
          <div
            className="bg-indigo-600 h-full transition-all duration-300 rounded-full"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>
    </div>
  );
};
