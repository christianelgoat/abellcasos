import { ReactNode } from 'react';

export interface Question {
  q: string;
  options: string[];
  a: number;
}

export interface CaseStudy {
  id: string;
  shortTitle: string;
  title: string;
  content: ReactNode;
  questions: Question[];
}
