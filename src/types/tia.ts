export type YearGroup = 1 | 2 | 3 | 4 | 5 | 6;

export interface WeeklyLessonNote {
  id: string;
  yearGroup: YearGroup;
  subjectCode: string;
  week: number;
  dateLabel: string;
  aspect: string;
  topic: string;
  walt: string[];
  keyVocabulary: string[];
  newWords: string[];
  learningObjectives: {
    cognitive: string;
    affective: string;
    psychomotor: string;
  };
  takeawayContent: string;
  homeFun: string;
}

export interface ExamBlueprint {
  id: string;
  yearGroup: YearGroup;
  subjectId: string;
  term: string;
  title: string;
  totalMarks: number;
  questions: unknown[];
}
