export type Choice = { id: string; text?: string; imageUrl?: string };

export type Part = { 
  id: string; 
  question: string; 
  marks: number; 
  solution: string; 
  explanation?: string 
};

export type Problem = {
  id: number;
  title?: string;
  displayTitle?: string;
  displayDesc?: string;
  tags?: readonly string[];
  type?: 'multiple-choice' | 'written';
  equation?: string;
  pdfUrl?: string;
  choices?: Choice[];
  solution?: string;
  explanation?: string;
  videoUrl?: string;
  solved?: boolean;
  marks?: number;
  parts?: Part[];
  solutionImage?: string;
  model?: 'basic' | 'vision';
};
