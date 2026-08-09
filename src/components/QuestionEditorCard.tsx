import React, { useState, useEffect } from 'react';
import { QuestionItem } from '../types';
import { CheckCircle2, Edit3, Save, AlertTriangle, ChevronLeft, ChevronRight, Image as ImageIcon, Sparkles, ZoomIn, Download, Upload, X, Eye } from 'lucide-react';

interface QuestionEditorCardProps {
  question: QuestionItem;
  currentIndex: number;
  totalQuestions: number;
  onUpdateQuestion: (updated: QuestionItem) => void;
  onApproveQuestion: (qId: string) => void;
  onNextQuestion: () => void;
  onPrevQuestion: () => void;
}

export const QuestionEditorCard: React.FC<QuestionEditorCardProps> = ({
  question,
  currentIndex,
  totalQuestions,
  onUpdateQuestion,
  onApproveQuestion,
  onNextQuestion,
  onPrevQuestion,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  // Local draft state for editing
  const [draft, setDraft] = useState<QuestionItem>({ ...question });

  // Synchronize local state when active question changes
  useEffect(() => {
    setDraft({ ...question });
    setIsEditing(false);
    setIsZoomed(false);
  }, [question]);

  const handleSaveEdits = () => {
    onUpdateQuestion(draft);
    setIsEditing(false);
  };

  const handleCustomImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        const url = reader.result as string;
        const updated = {
          ...draft,
          hasImage: true,
          imageUrl: url,
          extractedImageSource: `Custom Uploaded Image (${file.name})`,
        };
        setDraft(updated);
        onUpdateQuestion(updated);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="flex-1 bg-white border border-slate-200 rounded-xl shadow-xs p-5 sm:p-7 space-y-6">
      
      {/* Question Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 rounded-xl bg-indigo-600 text-white font-extrabold text-base flex items-center justify-center shadow-xs">
            Q{question.qNo}
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-slate-900 text-base">{question.section}</span>
              <span className="px-2 py-0.5 bg-indigo-50 text-indigo-700 text-xs font-semibold rounded-md border border-indigo-200">
                {question.topic}
              </span>
            </div>
            <p className="text-xs text-slate-500 font-medium">{question.sectionHindi}</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {question.isApproved ? (
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full flex items-center gap-1.5 border border-emerald-300">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Approved & Validated
            </span>
          ) : (
            <span className="px-3 py-1 bg-amber-50 text-amber-800 text-xs font-bold rounded-full border border-amber-200 flex items-center gap-1">
              Pending Validation
            </span>
          )}

          {isEditing ? (
            <button
              onClick={handleSaveEdits}
              className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1 transition-colors"
            >
              <Save className="w-3.5 h-3.5" /> Save Changes
            </button>
          ) : (
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1 transition-colors"
            >
              <Edit3 className="w-3.5 h-3.5 text-slate-600" /> Edit Question
            </button>
          )}
        </div>
      </div>

      {/* Discrepancy Alert Banner if present */}
      {(question.hasDiscrepancy || draft.hasDiscrepancy) && (
        <div className="p-4 bg-amber-50/90 border-l-4 border-amber-500 rounded-r-xl text-amber-900 text-xs space-y-1 shadow-2xs">
          <div className="flex items-center gap-2 font-bold text-amber-900">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0" />
            <span>DISCREPANCY ALERT IN SOURCE PAPER ANSWER KEY</span>
          </div>
          {isEditing ? (
            <textarea
              value={draft.discrepancyAlert || ''}
              onChange={(e) => setDraft({ ...draft, discrepancyAlert: e.target.value })}
              className="w-full p-2 bg-white border border-amber-300 rounded-md font-mono text-xs text-amber-950 focus:outline-none"
              rows={2}
            />
          ) : (
            <p className="font-mono text-[11px] text-amber-900 leading-relaxed">
              {question.discrepancyAlert}
            </p>
          )}
        </div>
      )}

      {/* Figures / Image Section if question has image */}
      {(question.hasImage || question.imageUrl || question.svgContent) && (
        <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-800">
              <ImageIcon className="w-4 h-4 text-indigo-600" />
              <span>Extracted Visual Diagram / Question Figure</span>
              {question.extractedImageSource && (
                <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-100 text-emerald-800 rounded-md border border-emerald-200">
                  {question.extractedImageSource}
                </span>
              )}
            </div>

            <label className="cursor-pointer text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 bg-white px-2.5 py-1 rounded-md border border-slate-200 shadow-2xs hover:bg-indigo-50">
              <Upload className="w-3 h-3" />
              <span>Replace Image</span>
              <input
                type="file"
                accept="image/*"
                onChange={handleCustomImageUpload}
                className="hidden"
              />
            </label>
          </div>
          
          <div className="bg-white p-3.5 rounded-lg border border-slate-200 flex flex-col md:flex-row gap-5 items-center">
            
            {/* Visual Image or SVG Box */}
            <div className="relative group shrink-0">
              {question.imageUrl ? (
                <div className="relative overflow-hidden rounded-lg border border-slate-200 shadow-xs max-w-[280px]">
                  <img
                    src={question.imageUrl}
                    alt="Question Diagram"
                    className="w-full max-h-48 object-contain bg-slate-50 p-1"
                  />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button
                      onClick={() => setIsZoomed(true)}
                      className="p-1.5 bg-white text-slate-900 rounded-lg text-xs font-bold shadow-md hover:bg-slate-100 flex items-center gap-1"
                    >
                      <ZoomIn className="w-3.5 h-3.5" /> Inspect
                    </button>
                  </div>
                </div>
              ) : question.svgContent ? (
                <div
                  className="w-full max-w-[280px] p-2 bg-white rounded-lg border border-slate-200 shadow-xs flex items-center justify-center overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: question.svgContent }}
                />
              ) : (
                <div className="w-48 h-32 bg-slate-100 rounded-lg border border-dashed border-slate-300 flex flex-col items-center justify-center text-slate-400 p-2 text-center">
                  <ImageIcon className="w-8 h-8 mb-1" />
                  <span className="text-[10px] font-medium text-slate-500">Image Tagged in Source</span>
                </div>
              )}
            </div>

            {/* Image Metadata & Description */}
            <div className="space-y-2 text-xs flex-1">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200 text-xs">
                  {question.imageTag || '[Figure Extracted]'}
                </span>
                {question.imageUrl && (
                  <button
                    onClick={() => setIsZoomed(true)}
                    className="text-[11px] text-indigo-600 font-semibold hover:underline flex items-center gap-1"
                  >
                    <Eye className="w-3 h-3" /> Full Zoom View
                  </button>
                )}
              </div>

              {isEditing ? (
                <textarea
                  value={draft.imageDescription || ''}
                  onChange={(e) => setDraft({ ...draft, imageDescription: e.target.value })}
                  className="w-full p-2 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-800"
                  rows={3}
                  placeholder="Describe visual step-by-step logic..."
                />
              ) : (
                <p className="text-slate-600 leading-relaxed italic bg-slate-50/80 p-2.5 rounded-lg border border-slate-200/80">
                  {question.imageDescription || 'Visual diagram logic transcribed from source PDF paper.'}
                </p>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Lightbox Modal for Zooming Extracted Image */}
      {isZoomed && question.imageUrl && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full p-5 shadow-2xl border border-slate-200 space-y-4 animate-in fade-in zoom-in-95 duration-150 relative">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div>
                <h3 className="font-bold text-slate-900 text-sm">
                  Full Resolution Image Inspection — Q{question.qNo}
                </h3>
                <p className="text-xs text-slate-500">{question.imageTag}</p>
              </div>
              <button
                onClick={() => setIsZoomed(false)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-md hover:bg-slate-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="bg-slate-950 rounded-xl p-4 flex items-center justify-center max-h-[70vh] overflow-auto">
              <img
                src={question.imageUrl}
                alt="Full resolution figure"
                className="max-w-full max-h-[65vh] object-contain rounded-md"
              />
            </div>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-slate-500 font-medium">
                {question.extractedImageSource || 'Source PDF Image Stream'}
              </span>
              <a
                href={question.imageUrl}
                download={`Question_Q${question.qNo}_Diagram.png`}
                className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg shadow-2xs flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" /> Download Image
              </a>
            </div>
          </div>
        </div>
      )}

      {/* DUAL BILINGUAL HITL DISPLAY (ENGLISH & HINDI IN TWO CLEAR PARTS) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
        
        {/* ================= ENGLISH PART ================= */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> Question — English
            </span>
            <span className="text-[10px] bg-indigo-100 text-indigo-800 font-bold px-2 py-0.5 rounded">
              EN
            </span>
          </div>

          {/* Question Text */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Question Text</label>
            {isEditing ? (
              <textarea
                value={draft.questionEng}
                onChange={(e) => setDraft({ ...draft, questionEng: e.target.value })}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:ring-1 focus:ring-indigo-500"
                rows={4}
              />
            ) : (
              <p className="text-sm font-semibold text-slate-900 whitespace-pre-line leading-relaxed">
                {question.questionEng}
              </p>
            )}
          </div>

          {/* Options */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Options (a, b, c, d)</label>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {(['a', 'b', 'c', 'd'] as const).map((opt) => {
                const isSelectedOption = question.correctOption === opt;
                return (
                  <div
                    key={opt}
                    className={`p-2.5 rounded-lg border flex items-center gap-2.5 transition-all ${
                      isSelectedOption
                        ? 'bg-emerald-50/90 border-emerald-400 font-bold text-emerald-950 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                        isSelectedOption
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      ({opt})
                    </span>

                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.optionsEng[opt]}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            optionsEng: { ...draft.optionsEng, [opt]: e.target.value },
                          })
                        }
                        className="flex-1 p-1 bg-white border border-slate-300 rounded text-xs"
                      />
                    ) : (
                      <span className="flex-1 font-medium">{question.optionsEng[opt]}</span>
                    )}

                    {isSelectedOption && (
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        Correct
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Solution English */}
          <div className="space-y-1 pt-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase">Solution — English</label>
            {isEditing ? (
              <textarea
                value={draft.solutionEng}
                onChange={(e) => setDraft({ ...draft, solutionEng: e.target.value })}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500"
                rows={5}
              />
            ) : (
              <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-line leading-relaxed">
                {question.solutionEng}
              </div>
            )}
          </div>

          {/* Correct Answer English */}
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-bold text-emerald-900 flex items-center justify-between">
            <span>Correct Option: ({question.correctOption})</span>
            <span className="font-extrabold text-emerald-800">{question.correctOptionValueEng}</span>
          </div>
        </div>

        {/* ================= HINDI PART ================= */}
        <div className="bg-slate-50/70 border border-slate-200/90 rounded-xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <span className="text-xs font-bold text-indigo-900 uppercase tracking-wider flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" /> प्रश्न — हिन्दी
            </span>
            <span className="text-[10px] bg-orange-100 text-orange-800 font-bold px-2 py-0.5 rounded">
              HI (हिन्दी)
            </span>
          </div>

          {/* Question Text Hindi */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-slate-500 uppercase">प्रश्न पाठ (Hindi)</label>
            {isEditing ? (
              <textarea
                value={draft.questionHin}
                onChange={(e) => setDraft({ ...draft, questionHin: e.target.value })}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-medium text-slate-900 focus:ring-1 focus:ring-indigo-500"
                rows={4}
              />
            ) : (
              <p className="text-sm font-semibold text-slate-900 whitespace-pre-line leading-relaxed">
                {question.questionHin}
              </p>
            )}
          </div>

          {/* Options Hindi */}
          <div className="space-y-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase">विकल्प (a, b, c, d)</label>
            <div className="grid grid-cols-1 gap-2 text-xs">
              {(['a', 'b', 'c', 'd'] as const).map((opt) => {
                const isSelectedOption = question.correctOption === opt;
                return (
                  <div
                    key={opt}
                    className={`p-2.5 rounded-lg border flex items-center gap-2.5 transition-all ${
                      isSelectedOption
                        ? 'bg-emerald-50/90 border-emerald-400 font-bold text-emerald-950 shadow-2xs'
                        : 'bg-white border-slate-200 text-slate-800'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                        isSelectedOption
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      ({opt})
                    </span>

                    {isEditing ? (
                      <input
                        type="text"
                        value={draft.optionsHin[opt]}
                        onChange={(e) =>
                          setDraft({
                            ...draft,
                            optionsHin: { ...draft.optionsHin, [opt]: e.target.value },
                          })
                        }
                        className="flex-1 p-1 bg-white border border-slate-300 rounded text-xs"
                      />
                    ) : (
                      <span className="flex-1 font-medium">{question.optionsHin[opt]}</span>
                    )}

                    {isSelectedOption && (
                      <span className="text-[10px] uppercase tracking-wider font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded">
                        सही उत्तर
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Step-by-Step Solution Hindi */}
          <div className="space-y-1 pt-2">
            <label className="text-[11px] font-bold text-slate-500 uppercase">हल — हिन्दी</label>
            {isEditing ? (
              <textarea
                value={draft.solutionHin}
                onChange={(e) => setDraft({ ...draft, solutionHin: e.target.value })}
                className="w-full p-2.5 bg-white border border-slate-300 rounded-lg text-xs font-mono text-slate-800 focus:ring-1 focus:ring-indigo-500"
                rows={5}
              />
            ) : (
              <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs font-mono text-slate-800 whitespace-pre-line leading-relaxed">
                {question.solutionHin}
              </div>
            )}
          </div>

          {/* Correct Answer Hindi */}
          <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg text-xs font-bold text-emerald-900 flex items-center justify-between">
            <span>सही विकल्प: ({question.correctOption})</span>
            <span className="font-extrabold text-emerald-800">{question.correctOptionValueHin}</span>
          </div>
        </div>

      </div>

      {/* Action Footer Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <button
            onClick={onPrevQuestion}
            disabled={currentIndex === 0}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Q
          </button>
          <span className="text-xs font-bold text-slate-600">
            Question {currentIndex + 1} of {totalQuestions}
          </span>
          <button
            onClick={onNextQuestion}
            disabled={currentIndex === totalQuestions - 1}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-slate-800 text-xs font-bold rounded-lg border border-slate-200 flex items-center gap-1 transition-colors"
          >
            Next Q <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={() => onApproveQuestion(question.id)}
          className={`px-5 py-2.5 text-xs font-bold rounded-xl shadow-xs flex items-center gap-2 transition-all ${
            question.isApproved
              ? 'bg-emerald-600 text-white hover:bg-emerald-700 ring-2 ring-emerald-300'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          <CheckCircle2 className="w-4 h-4" />
          <span>{question.isApproved ? 'Approved & Validated' : 'Approve Question'}</span>
        </button>
      </div>

    </div>
  );
};
