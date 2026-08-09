import React, { useState } from 'react';
import { PaperMetadata, UserProfile, QuestionItem, SectionType } from '../types';
import { FileText, Folder, CheckCircle, Download, ExternalLink, X, Loader2, Sparkles, Image as ImageIcon, UserCheck, Layers, BookMarked } from 'lucide-react';

interface GoogleDocsExportModalProps {
  paper: PaperMetadata;
  isOpen: boolean;
  onClose: () => void;
  onMarkExported: () => void;
  user?: UserProfile;
  onLoginGoogle?: () => void;
}

export const GoogleDocsExportModal: React.FC<GoogleDocsExportModalProps> = ({
  paper,
  isOpen,
  onClose,
  onMarkExported,
  user,
  onLoginGoogle,
}) => {
  const [docTitle, setDocTitle] = useState(`${paper.examName} - Approved Question Bank (${paper.year})`);
  const [folderName, setFolderName] = useState('Bilingual Question Banks');
  const [includeImages, setIncludeImages] = useState(true);
  const [includeDiscrepancies, setIncludeDiscrepancies] = useState(true);
  const [onlyApproved, setOnlyApproved] = useState(true);

  const [isExporting, setIsExporting] = useState(false);
  const [exportResult, setExportResult] = useState<{
    success: boolean;
    message: string;
    docUrl?: string;
  } | null>(null);

  if (!isOpen) return null;

  const approvedQuestions = paper.questions.filter((q) => q.isApproved);
  const targetQuestions = onlyApproved ? approvedQuestions : paper.questions;

  // Group target questions by Section / Subject -> Topic
  const sectionsGroup: Record<string, Record<string, QuestionItem[]>> = {};
  targetQuestions.forEach((q) => {
    const sec = q.section || 'General Intelligence & Reasoning';
    const top = q.topic || 'General';
    if (!sectionsGroup[sec]) {
      sectionsGroup[sec] = {};
    }
    if (!sectionsGroup[sec][top]) {
      sectionsGroup[sec][top] = [];
    }
    sectionsGroup[sec][top].push(q);
  });

  const handleExportToGoogleDocs = async () => {
    setIsExporting(true);
    setExportResult(null);

    try {
      const res = await fetch('/api/export-gdoc', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          docTitle,
          folderName,
          accessToken: user?.googleAccessToken,
          userEmail: user?.email,
          paper: { ...paper, questions: targetQuestions },
          sectionsGroup,
        }),
      });

      const data = await res.json();
      setIsExporting(false);

      if (data.success) {
        setExportResult({
          success: true,
          message: data.message,
          docUrl: data.docUrl,
        });
        onMarkExported();
      } else {
        throw new Error(data.error || 'Failed to export document');
      }
    } catch (err: any) {
      console.error(err);
      setIsExporting(false);
      setExportResult({
        success: false,
        message: err.message || 'Export error occurred.',
      });
    }
  };

  // Download raw HTML/Doc file structured by Subject -> Topic -> Questions
  const handleDownloadLocalDoc = () => {
    let content = `<!DOCTYPE html><html><head><meta charset="utf-8"><title>${docTitle}</title></head><body style="font-family: Arial, sans-serif; padding: 24px; color: #1e293b; max-width: 900px; margin: 0 auto;">`;
    
    // Header
    content += `<div style="text-align: center; border-bottom: 2px solid #4f46e5; padding-bottom: 16px; margin-bottom: 24px;">`;
    content += `<h1 style="color: #312e81; font-size: 24px; margin-bottom: 4px;">${paper.examName} (${paper.year})</h1>`;
    content += `<h2 style="color: #4f46e5; font-size: 16px; font-weight: normal; margin-top: 0;">Bilingual Question Bank — ${paper.shiftSet}</h2>`;
    content += `<p style="font-size: 12px; color: #64748b;">Exported on ${new Date().toLocaleDateString()} | Total Exported Questions: ${targetQuestions.length}</p>`;
    content += `</div>`;

    // Iterate over Sections / Subjects
    Object.entries(sectionsGroup).forEach(([sectionName, topicsMap], secIdx) => {
      content += `<div style="margin-top: 32px; margin-bottom: 24px;">`;
      content += `<h2 style="background-color: #312e81; color: #ffffff; padding: 10px 16px; font-size: 18px; border-radius: 6px; margin-bottom: 16px;">`;
      content += `SECTION ${secIdx + 1}: ${sectionName.toUpperCase()}`;
      content += `</h2>`;

      // Iterate over Topics (Subtabs)
      Object.entries(topicsMap).forEach(([topicName, qList]) => {
        content += `<div style="margin-left: 12px; margin-bottom: 24px; border-left: 3px solid #6366f1; padding-left: 12px;">`;
        content += `<h3 style="color: #4338ca; font-size: 15px; background-color: #eef2ff; padding: 6px 12px; border-radius: 4px; display: inline-block; margin-top: 0; margin-bottom: 12px;">`;
        content += `TOPIC SUBTAB: ${topicName} (${qList.length} Questions)`;
        content += `</h3>`;

        // Questions inside Topic
        qList.forEach((q) => {
          content += `<div style="background-color: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; margin-bottom: 16px;">`;
          content += `<div style="font-weight: bold; font-size: 14px; color: #0f172a; border-bottom: 1px solid #cbd5e1; padding-bottom: 6px; margin-bottom: 10px;">`;
          content += `Question Q${q.qNo} [${q.topic}] ${q.isApproved ? '✅ Approved' : ''}`;
          content += `</div>`;

          // English Version
          content += `<p style="margin-bottom: 6px;"><strong>Question (English):</strong> ${q.questionEng}</p>`;
          if (includeImages && q.hasImage) {
            content += `<p style="color: #6366f1; font-style: italic; font-size: 12px; margin: 4px 0;">📷 ${q.imageTag}</p>`;
          }
          content += `<p style="font-size: 13px; color: #334155; margin: 4px 0;"><strong>Options:</strong> (A) ${q.optionsEng.a} &nbsp;|&nbsp; (B) ${q.optionsEng.b} &nbsp;|&nbsp; (C) ${q.optionsEng.c} &nbsp;|&nbsp; (D) ${q.optionsEng.d}</p>`;
          content += `<div style="background-color: #f1f5f9; padding: 8px; border-radius: 4px; font-size: 12px; margin: 6px 0;">`;
          content += `<strong>Correct Answer:</strong> Option (${q.correctOption.toUpperCase()}) ${q.correctOptionValueEng}<br/>`;
          content += `<strong>Step-by-Step Solution:</strong><br/>${q.solutionEng.replace(/\n/g, '<br/>')}`;
          content += `</div>`;

          content += `<hr style="border: 0; border-top: 1px dashed #cbd5e1; margin: 12px 0;"/>`;

          // Hindi Version
          content += `<p style="margin-bottom: 6px;"><strong>प्रश्न (हिन्दी):</strong> ${q.questionHin}</p>`;
          content += `<p style="font-size: 13px; color: #334155; margin: 4px 0;"><strong>विकल्प:</strong> (A) ${q.optionsHin.a} &nbsp;|&nbsp; (B) ${q.optionsHin.b} &nbsp;|&nbsp; (C) ${q.optionsHin.c} &nbsp;|&nbsp; (D) ${q.optionsHin.d}</p>`;
          content += `<div style="background-color: #f1f5f9; padding: 8px; border-radius: 4px; font-size: 12px; margin: 6px 0;">`;
          content += `<strong>सही विकल्प:</strong> Option (${q.correctOption.toUpperCase()}) ${q.correctOptionValueHin}<br/>`;
          content += `<strong>हल (हिन्दी):</strong><br/>${q.solutionHin.replace(/\n/g, '<br/>')}`;
          content += `</div>`;

          if (includeDiscrepancies && q.hasDiscrepancy) {
            content += `<p style="color: #b91c1c; font-weight: bold; background-color: #fef2f2; padding: 6px; border-radius: 4px; font-size: 11px; margin-top: 8px;">${q.discrepancyAlert}</p>`;
          }

          content += `</div>`;
        });

        content += `</div>`;
      });

      content += `</div>`;
    });

    content += `</body></html>`;

    const blob = new Blob([content], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${paper.examName.replace(/\s+/g, '_')}_Bilingual_Question_Bank.html`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-xl border border-slate-200 space-y-5 animate-in fade-in zoom-in-95 duration-150">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-sm">Export to Google Docs & Drive</h3>
              <p className="text-xs text-slate-500">Organized by Subject & Topic subtabs in Google Workspace</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1 rounded-md hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Google Workspace Account Connection Chip */}
        <div className="p-3 bg-indigo-50/80 rounded-xl border border-indigo-200/80 flex items-center justify-between text-xs">
          {user?.isLoggedIn ? (
            <div className="flex items-center gap-2.5">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-7 h-7 rounded-full border border-indigo-300 shadow-2xs"
              />
              <div>
                <div className="font-bold text-slate-900 flex items-center gap-1">
                  <span>{user.name}</span>
                  <UserCheck className="w-3.5 h-3.5 text-emerald-600" />
                </div>
                <div className="text-[10px] text-indigo-700 font-medium">
                  Saving directly to Google Drive ({user.email})
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-between w-full">
              <div className="text-slate-700 font-medium">
                Sign in with Google to save directly to Workspace Drive
              </div>
              <button
                onClick={onLoginGoogle}
                className="px-2.5 py-1 bg-white hover:bg-indigo-100 text-indigo-700 font-bold rounded border border-indigo-300 text-[11px]"
              >
                Sign In
              </button>
            </div>
          )}
        </div>

        {exportResult ? (
          <div className="py-4 space-y-4 text-center">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-bold text-slate-900 text-base">Export Successful!</h4>
              <p className="text-xs text-slate-600 mt-1">{exportResult.message}</p>
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-2 text-left">
              <div className="flex items-center justify-between font-semibold text-slate-800">
                <span>Target Google Account:</span>
                <span className="text-indigo-700 font-bold">{user?.email || 'Google Workspace'}</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-slate-800">
                <span>Google Drive Folder:</span>
                <span className="text-indigo-700 font-bold">{folderName}</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-slate-800">
                <span>Document Structure:</span>
                <span className="text-slate-700 font-medium">Subject → Topic Subtabs</span>
              </div>
              <div className="flex items-center justify-between font-semibold text-slate-800">
                <span>Questions Exported:</span>
                <span className="text-emerald-700 font-bold">{targetQuestions.length} Qs</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              {exportResult.docUrl && (
                <a
                  href={exportResult.docUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1.5"
                >
                  <ExternalLink className="w-4 h-4" /> Open in Google Drive
                </a>
              )}
              <button
                onClick={handleDownloadLocalDoc}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" /> Download Local File
              </button>
              <button
                onClick={onClose}
                className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-lg shadow-2xs"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-4 text-xs">
            
            {/* Title Input */}
            <div>
              <label className="block text-slate-700 font-bold mb-1">Document Title</label>
              <input
                type="text"
                value={docTitle}
                onChange={(e) => setDocTitle(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-900 focus:ring-1 focus:ring-indigo-500"
              />
            </div>

            {/* Folder Name Input */}
            <div>
              <label className="block text-slate-700 font-bold mb-1 flex items-center gap-1">
                <Folder className="w-3.5 h-3.5 text-indigo-600" /> Workspace Drive Folder Name
              </label>
              <input
                type="text"
                value={folderName}
                onChange={(e) => setFolderName(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-medium text-slate-900 focus:ring-1 focus:ring-indigo-500"
                placeholder="e.g. Bilingual Question Banks"
              />
            </div>

            {/* Export Options Checkboxes */}
            <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/80 space-y-2.5">
              <div className="font-bold text-slate-800 text-xs">Export Configuration & Layout</div>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={onlyApproved}
                  onChange={(e) => setOnlyApproved(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-slate-700 font-medium">
                  Export Approved Questions Only ({approvedQuestions.length} of {paper.questions.length})
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeImages}
                  onChange={(e) => setIncludeImages(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-slate-700 font-medium flex items-center gap-1">
                  <ImageIcon className="w-3.5 h-3.5 text-slate-500" /> Include Extracted Figures & Visual Tags
                </span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={includeDiscrepancies}
                  onChange={(e) => setIncludeDiscrepancies(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-slate-700 font-medium">
                  Include Discrepancy Alerts & Verification Notes
                </span>
              </label>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center justify-between pt-2">
              <button
                onClick={handleDownloadLocalDoc}
                className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download HTML/Doc
              </button>

              <div className="flex items-center gap-2">
                <button
                  onClick={onClose}
                  className="px-3.5 py-2 text-slate-600 hover:text-slate-900 text-xs font-semibold"
                >
                  Cancel
                </button>
                <button
                  onClick={handleExportToGoogleDocs}
                  disabled={isExporting || targetQuestions.length === 0}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1.5"
                >
                  {isExporting ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Exporting...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Confirm Export</span>
                    </>
                  )}
                </button>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
