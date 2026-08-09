export type SectionType =
  | 'General Intelligence & Reasoning'
  | 'General Awareness'
  | 'Quantitative Aptitude'
  | 'English Comprehension';

export type SectionHindiType =
  | 'सामान्य बुद्धि एवं तर्कशक्ति'
  | 'सामान्य जागरूकता'
  | 'संख्यात्मक अभियोग्यता'
  | 'अंग्रेजी भाषा / समझ';

export interface QuestionOption {
  a: string;
  b: string;
  c: string;
  d: string;
}

export interface QuestionItem {
  id: string;
  qNo: number;
  section: SectionType;
  sectionHindi: SectionHindiType;
  topic: string;
  topicHindi?: string;
  hasImage: boolean;
  imageUrl?: string;
  svgContent?: string;
  extractedImageSource?: string;
  imageDescription?: string;
  imageTag: string;
  questionEng: string;
  questionHin: string;
  optionsEng: QuestionOption;
  optionsHin: QuestionOption;
  solutionEng: string;
  solutionHin: string;
  correctOption: 'a' | 'b' | 'c' | 'd';
  correctOptionValueEng: string;
  correctOptionValueHin: string;
  hasDiscrepancy: boolean;
  discrepancyAlert?: string;
  isApproved: boolean;
}

export type PaperStatus = 'In Review' | 'Verified' | 'Exported' | 'Draft';

export interface UserProfile {
  name: string;
  email: string;
  avatarUrl: string;
  isLoggedIn: boolean;
  googleAccessToken?: string;
}

export interface PaperMetadata {
  id: string;
  fileName: string;
  examName: string;
  year: string;
  shiftSet: string;
  totalQuestionsDetected: number;
  extractedCount: number;
  uploadDate: string;
  status: PaperStatus;
  questions: QuestionItem[];
  exportDetails?: {
    exportedAt: string;
    docUrl?: string;
    docTitle?: string;
    folderName?: string;
  };
}

export interface FilterState {
  section: SectionType | 'All';
  topic: string | 'All';
}
