export type UnitId = 'unit1' | 'unit2' | 'unit3' | 'unit4';

export type DiagramType =
  | 'alphabet-ejoty'
  | 'blood-relations'
  | 'venn-diagram'
  | 'seating-arrangement'
  | 'syllogism-venn'
  | 'figure-counting'
  | 'cube-dice'
  | 'paper-folding'
  | 'computer-block'
  | 'memory-hierarchy'
  | 'ms-word-merge'
  | 'excel-cell-ref'
  | 'internet-flow'
  | 'cia-triad'
  | 'cyber-threats';

export interface NoteTable {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface SolvedExample {
  question: string;
  solutionSteps: string[];
  answer: string;
}

export interface NoteSubSection {
  heading: string;
  content: string[];
  bulletPoints?: string[];
  table?: NoteTable;
  shortcutFormula?: string;
  example?: SolvedExample;
}

export interface NoteTopic {
  id: string;
  number: string;
  titleHi: string;
  titleEn: string;
  summary: string;
  diagram?: DiagramType;
  keyPoints: string[];
  subSections: NoteSubSection[];
  examTips: string[];
}

export interface SyllabusUnit {
  id: UnitId;
  unitLabel: string;
  titleHi: string;
  titleEn: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  topics: NoteTopic[];
}

export interface QuizQuestion {
  id: string;
  unitId: UnitId;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
