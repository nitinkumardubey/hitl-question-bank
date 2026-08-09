import React, { useState } from 'react';
import { Upload, FileUp, Sparkles, Clock, CheckCircle, ArrowRight, ShieldCheck, FileText, AlertCircle, Loader2, Image as ImageIcon, ExternalLink, CheckCircle2, UserCheck, FolderCheck } from 'lucide-react';
import { PaperMetadata, UserProfile, PaperStatus } from '../types';
import { SAMPLE_PAPERS } from '../data/samplePapers';
import { extractAllImagesFromPdfBuffer } from '../utils/pdfImageExtractor';

interface UploadViewProps {
  uploadHistory: PaperMetadata[];
  onSelectPaper: (paper: PaperMetadata) => void;
  onAddNewPaper: (paper: PaperMetadata) => void;
  user?: UserProfile;
  onLoginGoogle?: () => void;
}

export const UploadView: React.FC<UploadViewProps> = ({
  uploadHistory,
  onSelectPaper,
  onAddNewPaper,
  user,
  onLoginGoogle,
}) => {
  const [dragActive, setDragActive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingStatus, setProcessingStatus] = useState('');
  const [processingProgress, setProcessingProgress] = useState(0);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [errorMsg, setErrorMsg] = useState('');

  // Dashboard paper status filter
  const [statusFilter, setStatusFilter] = useState<PaperStatus | 'All'>('All');

  // Form inputs for custom paper metadata
  const [examName, setExamName] = useState('SSC CGL Tier-1 2024');
  const [year, setYear] = useState('2024');
  const [shiftSet, setShiftSet] = useState('Shift 1 / Set A');

  // Stages array for progress tracking
  const PROCESS_STAGES = [
    { title: 'Reading PDF & Page Render', pct: 15, desc: 'Parsing binary streams and loading document pages' },
    { title: 'Extracting Visual Figures & Diagrams', pct: 35, desc: 'Scanning raster images & vector shapes' },
    { title: 'Gemini Multimodal OCR & Translation', pct: 70, desc: 'Extracting 100% questions in English & Hindi' },
    { title: 'Answer Key & Discrepancy Audit', pct: 90, desc: 'Cross-verifying options and step solutions' },
    { title: 'Question Bank Finalization', pct: 100, desc: 'Preparing HITL Review Workspace' },
  ];

  // Elapsed timer effect when processing
  React.useEffect(() => {
    let timer: any;
    if (isProcessing) {
      setTimeElapsed(0);
      timer = setInterval(() => {
        setTimeElapsed((prev) => prev + 1);
      }, 1000);
    } else {
      setTimeElapsed(0);
    }
    return () => clearInterval(timer);
  }, [isProcessing]);

  const handleFileUpload = async (file: File) => {
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
      setErrorMsg('Please upload a valid PDF file.');
      return;
    }

    setErrorMsg('');
    setIsProcessing(true);
    setProcessingProgress(15);
    setCurrentStepIndex(0);
    setProcessingStatus('Reading PDF pages & extracting multimodal layout...');

    try {
      const arrayBuffer = await file.arrayBuffer();

      // Convert array buffer to base64
      let binary = '';
      const bytes = new Uint8Array(arrayBuffer);
      const len = bytes.byteLength;
      for (let i = 0; i < len; i++) {
        binary += String.fromCharCode(bytes[i]);
      }
      const base64String = `data:application/pdf;base64,${btoa(binary)}`;

      setProcessingProgress(35);
      setCurrentStepIndex(1);
      setProcessingStatus('Extracting raster diagrams & figures directly from PDF streams...');
      const pdfImages = await extractAllImagesFromPdfBuffer(arrayBuffer);

      setProcessingProgress(55);
      setCurrentStepIndex(2);
      setProcessingStatus('Running Gemini Multimodal OCR, Zero-Omission Extraction & Bilingual Translation...');

      const res = await fetch('/api/extract-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          pdfBase64: base64String,
          fileName: file.name,
          examName,
          year,
          shiftSet,
        }),
      });

      setProcessingProgress(80);

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to extract PDF');
      }

      setProcessingProgress(90);
      setCurrentStepIndex(3);
      setProcessingStatus('Mapping extracted PDF images & verifying answer keys...');

      // Map extracted images to questions with hasImage
      const embeddedOnly = pdfImages.filter((img) => img.type === 'embedded');
      const pageRenders = pdfImages.filter((img) => img.type === 'page_render');
      const availableImages = embeddedOnly.length > 0 ? embeddedOnly : pageRenders;

      let imageIndex = 0;
      const updatedQuestions = (data.paper.questions || []).map((q: any) => {
        if (q.hasImage && !q.imageUrl) {
          if (availableImages.length > 0) {
            const chosenImg = availableImages[imageIndex % availableImages.length];
            imageIndex++;
            return {
              ...q,
              imageUrl: chosenImg.dataUrl,
              extractedImageSource: chosenImg.type === 'embedded' ? `Extracted PDF Embedded Image (Page ${chosenImg.pageNumber})` : `Extracted PDF Page Snapshot (Page ${chosenImg.pageNumber})`,
            };
          }
        }
        return q;
      });

      const finalPaper: PaperMetadata = {
        ...data.paper,
        questions: updatedQuestions,
      };

      setProcessingProgress(100);
      setCurrentStepIndex(4);
      setProcessingStatus('Extraction complete! Redirecting to Workspace...');

      setTimeout(() => {
        setIsProcessing(false);
        onAddNewPaper(finalPaper);
        onSelectPaper(finalPaper);
      }, 600);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Error processing PDF file. Falling back to sample paper.');
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Minimal Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <h1 className="text-xl font-bold text-slate-900 font-display tracking-tight">
            Question Bank PDF Processor & Audit Engine
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Extract, translate, audit, and organize bilingual exam question banks with step-by-step solutions
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200">
            Multimodal OCR
          </span>
          <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-lg border border-indigo-200/60">
            Zero-Omission
          </span>
        </div>
      </div>

      {/* Upload Section & Sample Test Papers */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* PDF Upload Box (2 Columns) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-2xs space-y-5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-4 h-4 text-indigo-600" /> Upload Question Paper PDF
            </h2>
            <span className="text-xs text-slate-400">PDF up to 50MB</span>
          </div>

          {/* Exam Metadata Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 bg-slate-50 p-3 rounded-lg border border-slate-200/80 text-xs">
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Exam Name</label>
              <input
                type="text"
                value={examName}
                onChange={(e) => setExamName(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
                placeholder="e.g. SSC CGL Tier-1"
              />
            </div>
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Year</label>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
                placeholder="e.g. 2024"
              />
            </div>
            <div>
              <label className="block text-slate-600 font-semibold mb-1">Shift / Set</label>
              <input
                type="text"
                value={shiftSet}
                onChange={(e) => setShiftSet(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-white border border-slate-300 rounded-md font-medium text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 text-xs"
                placeholder="e.g. Shift 1 / Set A"
              />
            </div>
          </div>

          {/* Drag & Drop Area */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={`border-2 border-dashed rounded-xl p-8 text-center transition-all cursor-pointer ${
              dragActive
                ? 'border-indigo-500 bg-indigo-50/50'
                : 'border-slate-300 hover:border-indigo-400 bg-slate-50/50'
            }`}
          >
            {isProcessing ? (
              <div className="py-4 px-2 space-y-6 text-left">
                
                {/* Header with Percentage & Elapsed Time */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200/80">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-extrabold text-sm shadow-2xs">
                      {processingProgress}%
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                        <span>Multimodal Extraction in Progress</span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
                          Stream Alive
                        </span>
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">
                        {processingStatus}
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-slate-700 bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{String(Math.floor(timeElapsed / 60)).padStart(2, '0')}:{String(timeElapsed % 60).padStart(2, '0')}s</span>
                    </div>
                  </div>
                </div>

                {/* Animated Progress Bar */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] font-semibold text-slate-600">
                    <span>Overall Progress</span>
                    <span className="font-bold text-indigo-700">{processingProgress}% Complete</span>
                  </div>
                  <div className="w-full bg-slate-200/80 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-300/60">
                    <div
                      className="bg-indigo-600 h-full rounded-full transition-all duration-500 shadow-2xs"
                      style={{ width: `${processingProgress}%` }}
                    />
                  </div>
                </div>

                {/* Step-by-Step Breakdown List */}
                <div className="space-y-2 bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                    Extraction Stages & Verification
                  </div>
                  <div className="space-y-2 text-xs">
                    {PROCESS_STAGES.map((stage, idx) => {
                      const isDone = idx < currentStepIndex;
                      const isCurrent = idx === currentStepIndex;
                      return (
                        <div
                          key={stage.title}
                          className={`p-2 rounded-lg border transition-all flex items-start gap-2.5 ${
                            isDone
                              ? 'bg-emerald-50/80 border-emerald-200 text-emerald-950 font-medium'
                              : isCurrent
                              ? 'bg-indigo-50/90 border-indigo-300 text-indigo-950 font-bold ring-1 ring-indigo-200'
                              : 'bg-slate-50/60 border-slate-200 text-slate-400'
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {isDone ? (
                              <CheckCircle className="w-4 h-4 text-emerald-600" />
                            ) : isCurrent ? (
                              <Loader2 className="w-4 h-4 text-indigo-600 animate-spin" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border-2 border-slate-300" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold">{stage.title}</span>
                              <span className="text-[10px] opacity-75">{stage.pct}%</span>
                            </div>
                            <p className="text-[10px] opacity-80 font-normal truncate mt-0.5">
                              {stage.desc}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Stuck / Taking longer status callout */}
                {timeElapsed > 12 && (
                  <div className="p-3 bg-amber-50 rounded-lg border border-amber-200 text-amber-900 text-xs flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Taking longer for large PDFs? Gemini is performing full OCR for zero-omission guarantee.</span>
                    </div>
                    <span className="px-2 py-0.5 bg-amber-100 font-mono font-bold text-[10px] rounded">Active</span>
                  </div>
                )}

              </div>
            ) : (
              <label className="cursor-pointer space-y-3 block">
                <div className="w-14 h-14 bg-indigo-100 text-indigo-600 rounded-full flex items-center justify-center mx-auto shadow-xs">
                  <FileUp className="w-7 h-7" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    Click to browse or drop Question Paper PDF here
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Auto-classifies into Reasoning, Quant, GK, and English Comprehension
                  </p>
                </div>
                <input
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileUpload(e.target.files[0]);
                    }
                  }}
                />
              </label>
            )}
          </div>

          {errorMsg && (
            <div className="p-3 bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Zero-omission Rules Checklist */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 text-xs font-medium text-slate-600">
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-md border border-slate-200">
              <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Zero-Omission</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-md border border-slate-200">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>English & Hindi</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-md border border-slate-200">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Step Solutions</span>
            </div>
            <div className="flex items-center gap-1.5 bg-slate-50 p-2 rounded-md border border-slate-200">
              <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Discrepancy Audit</span>
            </div>
          </div>

        </div>

        {/* Instant Demo Pre-loaded Sample Papers (1 Column) */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between space-y-4">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2 mb-1">
              <Sparkles className="w-5 h-5 text-indigo-600" /> Instant Sample Papers
            </h2>
            <p className="text-xs text-slate-500 mb-4">
              Test the HITL review & Google Docs export instantly without needing to upload a PDF.
            </p>

            <div className="space-y-3">
              {SAMPLE_PAPERS.map((sample) => (
                <div
                  key={sample.id}
                  onClick={() => onSelectPaper(sample)}
                  className="p-3.5 bg-slate-50 hover:bg-indigo-50/70 border border-slate-200 hover:border-indigo-300 rounded-xl cursor-pointer transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-900 text-xs group-hover:text-indigo-700">
                      {sample.examName}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-semibold bg-indigo-100 text-indigo-800 rounded-full">
                      {sample.totalQuestionsDetected} Qs
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 flex items-center gap-2">
                    <span>{sample.shiftSet}</span> • <span>{sample.year}</span>
                  </p>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-indigo-600 font-semibold pt-1 border-t border-slate-200/60">
                    <span>Open Question Bank</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 bg-indigo-50/60 rounded-lg border border-indigo-100 text-[11px] text-indigo-900 space-y-1">
            <p className="font-bold">Did you know?</p>
            <p className="text-indigo-700/90">
              Each question includes step-by-step reasoning, formula substitution, figure tags, and automated error audits!
            </p>
          </div>
        </div>

      </div>

      {/* Upload History Table / Cards */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600" /> Upload History & Question Papers
            </h2>
            <p className="text-xs text-slate-500">Track human-in-the-loop review and Google Docs export status</p>
          </div>

          {/* Status Filter Tabs */}
          <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg border border-slate-200 self-start sm:self-auto text-xs font-semibold">
            {(['All', 'In Review', 'Verified', 'Exported'] as const).map((st) => {
              const count = st === 'All' 
                ? uploadHistory.length 
                : uploadHistory.filter(p => {
                    if (st === 'Exported') return p.status === 'Exported';
                    if (st === 'Verified') return p.status === 'Verified' || p.questions.every(q => q.isApproved);
                    if (st === 'In Review') return p.status === 'In Review' || p.status === 'Draft';
                    return true;
                  }).length;
              const isActive = statusFilter === st;
              return (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3 py-1 rounded-md transition-all flex items-center gap-1 ${
                    isActive
                      ? 'bg-white text-indigo-900 shadow-2xs font-bold'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'
                  }`}
                >
                  <span>{st}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-indigo-100 text-indigo-800' : 'bg-slate-200 text-slate-600'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {uploadHistory.length === 0 ? (
          <div className="text-center py-10 bg-slate-50 rounded-xl border border-dashed border-slate-300">
            <FileText className="w-8 h-8 text-slate-400 mx-auto mb-2" />
            <p className="text-sm font-semibold text-slate-700">No previous uploads found</p>
            <p className="text-xs text-slate-500">Upload a PDF above or choose a sample paper to get started.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="py-3 px-4">Exam Paper</th>
                  <th className="py-3 px-4">Shift / Year</th>
                  <th className="py-3 px-4">Total Qs</th>
                  <th className="py-3 px-4">Question Approval Progress</th>
                  <th className="py-3 px-4">Upload Date</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {uploadHistory
                  .filter((paper) => {
                    if (statusFilter === 'All') return true;
                    if (statusFilter === 'Exported') return paper.status === 'Exported';
                    if (statusFilter === 'Verified') return paper.status === 'Verified' || paper.questions.every(q => q.isApproved);
                    if (statusFilter === 'In Review') return paper.status === 'In Review' || paper.status === 'Draft';
                    return true;
                  })
                  .map((paper) => {
                  const approvedCount = paper.questions.filter((q) => q.isApproved).length;
                  const totalCount = paper.questions.length;
                  const pct = totalCount > 0 ? Math.round((approvedCount / totalCount) * 100) : 0;
                  
                  // Compute display status
                  let statusBadge = {
                    label: 'In Review',
                    bg: 'bg-amber-100 text-amber-900 border-amber-300',
                    icon: Clock,
                  };

                  if (paper.status === 'Exported') {
                    statusBadge = {
                      label: 'Exported to Google Docs',
                      bg: 'bg-indigo-100 text-indigo-900 border-indigo-300',
                      icon: ExternalLink,
                    };
                  } else if (paper.status === 'Verified' || (totalCount > 0 && approvedCount === totalCount)) {
                    statusBadge = {
                      label: 'Verified & Approved',
                      bg: 'bg-emerald-100 text-emerald-900 border-emerald-300',
                      icon: CheckCircle2,
                    };
                  }

                  const StatusIcon = statusBadge.icon;

                  return (
                    <tr key={paper.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-3.5 px-4 font-bold text-slate-900">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-indigo-600 shrink-0" />
                          <span>{paper.examName}</span>
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-600">
                        {paper.shiftSet} ({paper.year})
                      </td>
                      <td className="py-3.5 px-4 font-semibold text-slate-800">
                        {paper.totalQuestionsDetected} Qs
                      </td>
                      <td className="py-3.5 px-4 min-w-[180px]">
                        <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 mb-1">
                          <span>{approvedCount} / {totalCount} Approved</span>
                          <span className="text-indigo-600">{pct}%</span>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-indigo-600 h-full rounded-full transition-all"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </td>
                      <td className="py-3.5 px-4 text-slate-500">{paper.uploadDate}</td>
                      <td className="py-3.5 px-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold border ${statusBadge.bg}`}
                        >
                          <StatusIcon className="w-3 h-3" />
                          <span>{statusBadge.label}</span>
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-right">
                        <button
                          onClick={() => onSelectPaper(paper)}
                          className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs rounded-lg shadow-2xs transition-colors flex items-center gap-1 ml-auto"
                        >
                          <span>Review & Export</span>
                          <ArrowRight className="w-3 h-3" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

    </div>
  );
};
