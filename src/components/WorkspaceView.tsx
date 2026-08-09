import React, { useState } from 'react';
import { PaperMetadata, QuestionItem, SectionType, UserProfile } from '../types';
import { AuditHeaderBar } from './AuditHeaderBar';
import { SidebarFilter } from './SidebarFilter';
import { QuestionEditorCard } from './QuestionEditorCard';
import { GoogleDocsExportModal } from './GoogleDocsExportModal';

interface WorkspaceViewProps {
  paper: PaperMetadata;
  onUpdatePaper: (updatedPaper: PaperMetadata) => void;
  onGoBack: () => void;
  user?: UserProfile;
  onLoginGoogle?: () => void;
}

export const WorkspaceView: React.FC<WorkspaceViewProps> = ({
  paper,
  onUpdatePaper,
  onGoBack,
  user,
  onLoginGoogle,
}) => {
  const [selectedSection, setSelectedSection] = useState<SectionType | 'All'>('All');
  const [selectedQuestionId, setSelectedQuestionId] = useState<string>(
    paper.questions[0]?.id || ''
  );
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Filtered active list of questions based on section filter
  const activeQuestions =
    selectedSection === 'All'
      ? paper.questions
      : paper.questions.filter((q) => q.section === selectedSection);

  // Active question index and object
  const activeQuestionIndex = activeQuestions.findIndex((q) => q.id === selectedQuestionId);
  const currentQuestion =
    activeQuestions[activeQuestionIndex >= 0 ? activeQuestionIndex : 0] || paper.questions[0];

  // Update a question in paper state
  const handleUpdateQuestion = (updatedQ: QuestionItem) => {
    const updatedQuestions = paper.questions.map((q) => (q.id === updatedQ.id ? updatedQ : q));
    onUpdatePaper({ ...paper, questions: updatedQuestions });
  };

  // Toggle approval on a question
  const handleApproveQuestion = (qId: string) => {
    const updatedQuestions = paper.questions.map((q) => {
      if (q.id === qId) {
        return { ...q, isApproved: !q.isApproved };
      }
      return q;
    });
    const allApproved = updatedQuestions.every(q => q.isApproved);
    onUpdatePaper({ 
      ...paper, 
      questions: updatedQuestions,
      status: allApproved ? 'Verified' : 'In Review'
    });
  };

  // Approve all questions in paper
  const handleApproveAll = () => {
    const updatedQuestions = paper.questions.map((q) => ({ ...q, isApproved: true }));
    onUpdatePaper({ ...paper, questions: updatedQuestions, status: 'Verified' });
  };

  const handleNextQuestion = () => {
    if (activeQuestionIndex < activeQuestions.length - 1) {
      setSelectedQuestionId(activeQuestions[activeQuestionIndex + 1].id);
    }
  };

  const handlePrevQuestion = () => {
    if (activeQuestionIndex > 0) {
      setSelectedQuestionId(activeQuestions[activeQuestionIndex - 1].id);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Top Audit Header Bar */}
      <AuditHeaderBar
        paper={paper}
        onApproveAll={handleApproveAll}
        onOpenExportModal={() => setIsExportModalOpen(true)}
        onGoBack={onGoBack}
      />

      {/* Main Workspace Layout (Sidebar Filter + Question Display Card) */}
      <div className="flex flex-col lg:flex-row gap-6 items-start">
        
        {/* Left Hand Side: Section & Topic Filter with Q# grid */}
        <SidebarFilter
          questions={paper.questions}
          selectedSection={selectedSection}
          setSelectedSection={setSelectedSection}
          selectedQuestionId={currentQuestion?.id || ''}
          onSelectQuestion={(qId) => setSelectedQuestionId(qId)}
        />

        {/* Right Hand Side: HITL Dual View & Editable Question Display */}
        {currentQuestion ? (
          <QuestionEditorCard
            question={currentQuestion}
            currentIndex={activeQuestionIndex >= 0 ? activeQuestionIndex : 0}
            totalQuestions={activeQuestions.length}
            onUpdateQuestion={handleUpdateQuestion}
            onApproveQuestion={handleApproveQuestion}
            onNextQuestion={handleNextQuestion}
            onPrevQuestion={handlePrevQuestion}
          />
        ) : (
          <div className="flex-1 bg-white p-12 text-center rounded-xl border border-slate-200">
            <p className="text-slate-500 font-medium">No question selected.</p>
          </div>
        )}

      </div>

      {/* Google Docs Workspace Export Modal */}
      <GoogleDocsExportModal
        paper={paper}
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        onMarkExported={() => onUpdatePaper({ ...paper, status: 'Exported' })}
        user={user}
        onLoginGoogle={onLoginGoogle}
      />

    </div>
  );
};
