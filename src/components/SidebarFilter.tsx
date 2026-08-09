import React from 'react';
import { SectionType, QuestionItem } from '../types';
import { CheckCircle2, AlertTriangle, Layers, BookMarked, HelpCircle } from 'lucide-react';

interface SidebarFilterProps {
  questions: QuestionItem[];
  selectedSection: SectionType | 'All';
  setSelectedSection: (sec: SectionType | 'All') => void;
  selectedQuestionId: string;
  onSelectQuestion: (qId: string) => void;
}

const SECTIONS: { key: SectionType; titleEng: string; titleHin: string }[] = [
  {
    key: 'General Intelligence & Reasoning',
    titleEng: 'Reasoning',
    titleHin: 'सामान्य बुद्धि एवं तर्कशक्ति',
  },
  {
    key: 'General Awareness',
    titleEng: 'General Awareness',
    titleHin: 'सामान्य जागरूकता',
  },
  {
    key: 'Quantitative Aptitude',
    titleEng: 'Quant Aptitude',
    titleHin: 'संख्यात्मक अभियोग्यता',
  },
  {
    key: 'English Comprehension',
    titleEng: 'English',
    titleHin: 'अंग्रेजी भाषा / समझ',
  },
];

export const SidebarFilter: React.FC<SidebarFilterProps> = ({
  questions,
  selectedSection,
  setSelectedSection,
  selectedQuestionId,
  onSelectQuestion,
}) => {
  const [approvalFilter, setApprovalFilter] = React.useState<'All' | 'Approved' | 'Pending'>('All');

  // Filter questions by section and approval filter
  const activeQuestions = questions.filter((q) => {
    if (selectedSection !== 'All' && q.section !== selectedSection) return false;
    if (approvalFilter === 'Approved') return q.isApproved;
    if (approvalFilter === 'Pending') return !q.isApproved;
    return true;
  });

  // Group active questions by Topic
  const topicsGroup: Record<string, QuestionItem[]> = {};
  activeQuestions.forEach((q) => {
    const topicKey = q.topic || 'General';
    if (!topicsGroup[topicKey]) {
      topicsGroup[topicKey] = [];
    }
    topicsGroup[topicKey].push(q);
  });

  return (
    <aside className="w-full lg:w-80 bg-white border border-slate-200 rounded-xl p-4 shadow-xs flex flex-col space-y-5 h-fit shrink-0">
      
      {/* Section Filter Header */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xs font-bold text-slate-900 tracking-wider uppercase flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-indigo-600" /> Subject / Section
          </h3>
          <button
            onClick={() => setSelectedSection('All')}
            className={`text-[11px] font-semibold px-2 py-0.5 rounded-md transition-colors ${
              selectedSection === 'All'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-500 hover:text-slate-900 bg-slate-100'
            }`}
          >
            All ({questions.length})
          </button>
        </div>

        {/* Section List buttons */}
        <div className="space-y-1">
          {SECTIONS.map((sec) => {
            const count = questions.filter((q) => q.section === sec.key).length;
            const isSelected = selectedSection === sec.key;
            return (
              <button
                key={sec.key}
                onClick={() => setSelectedSection(sec.key)}
                className={`w-full text-left p-2.5 rounded-lg text-xs transition-all flex items-center justify-between font-medium border ${
                  isSelected
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-bold shadow-2xs'
                    : 'border-transparent text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div>
                  <div className="text-slate-900">{sec.titleEng}</div>
                  <div className="text-[10px] text-slate-500 font-normal">{sec.titleHin}</div>
                </div>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    isSelected ? 'bg-indigo-200 text-indigo-900' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <hr className="border-slate-200" />

      {/* Topics Breakdown & Question Numbers */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold text-slate-900 tracking-wider uppercase flex items-center gap-1.5">
            <BookMarked className="w-4 h-4 text-indigo-600" /> Topics & Questions
          </h3>
          <span className="text-[10px] text-slate-500">
            {Object.keys(topicsGroup).length} Topics
          </span>
        </div>

        {/* Approval Quick Filter Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg text-[11px] font-bold">
          <button
            onClick={() => setApprovalFilter('All')}
            className={`py-1 rounded text-center transition-colors ${
              approvalFilter === 'All'
                ? 'bg-white text-indigo-900 shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            All Qs
          </button>
          <button
            onClick={() => setApprovalFilter('Pending')}
            className={`py-1 rounded text-center transition-colors ${
              approvalFilter === 'Pending'
                ? 'bg-amber-50 text-amber-900 border border-amber-200 font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Pending
          </button>
          <button
            onClick={() => setApprovalFilter('Approved')}
            className={`py-1 rounded text-center transition-colors ${
              approvalFilter === 'Approved'
                ? 'bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold shadow-2xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Approved
          </button>
        </div>

        {Object.keys(topicsGroup).length === 0 ? (
          <div className="p-4 text-center text-xs text-slate-500 bg-slate-50 rounded-lg">
            No questions found in this section.
          </div>
        ) : (
          <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
            {Object.entries(topicsGroup).map(([topicName, qList]) => (
              <div key={topicName} className="bg-slate-50/80 p-3 rounded-lg border border-slate-200/80 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-800 tracking-tight">
                    {topicName}
                  </span>
                  <span className="text-[10px] font-medium text-slate-500 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                    {qList.length} Qs
                  </span>
                </div>

                {/* Question Numbers Grid under Topic */}
                <div className="grid grid-cols-4 gap-1.5 pt-1">
                  {qList.map((q) => {
                    const isCurrent = q.id === selectedQuestionId;
                    return (
                      <button
                        key={q.id}
                        onClick={() => onSelectQuestion(q.id)}
                        className={`relative p-1.5 rounded-md text-xs font-bold text-center transition-all flex flex-col items-center justify-center border ${
                          isCurrent
                            ? 'bg-indigo-600 text-white border-indigo-700 shadow-sm ring-2 ring-indigo-300'
                            : q.isApproved
                            ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
                            : q.hasDiscrepancy
                            ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        <span>Q{q.qNo}</span>
                        <div className="flex items-center gap-0.5 mt-0.5">
                          {q.isApproved && (
                            <CheckCircle2
                              className={`w-3 h-3 ${isCurrent ? 'text-white' : 'text-emerald-600'}`}
                            />
                          )}
                          {q.hasDiscrepancy && (
                            <AlertTriangle
                              className={`w-3 h-3 ${isCurrent ? 'text-amber-200' : 'text-amber-600'}`}
                            />
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Legend Footnote */}
      <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-[11px] space-y-1 text-slate-600">
        <div className="font-semibold text-slate-700 mb-1">Status Legend</div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 shrink-0"></span>
          <span>Approved Question</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 shrink-0"></span>
          <span>Discrepancy Alert / Edit Needed</span>
        </div>
      </div>

    </aside>
  );
};
