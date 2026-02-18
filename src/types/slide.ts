// Discriminated union types for all slide types

export interface CoverSlide {
  type: 'cover';
  id: string;
  title: string;
  subtitle: string;
  presenter: string;
  date: string;
}

export interface ImpactSlide {
  type: 'impact';
  id: string;
  title: string;
  statement: string;
  subtext?: string;
}

export interface SectionDividerSlide {
  type: 'section-divider';
  id: string;
  title: string;
  phaseNumber: number;
  phaseTitle: string;
  description?: string;
}

export interface TwoColumnSlide {
  type: 'two-column';
  id: string;
  title: string;
  leftTitle: string;
  leftDescription: string;
  rightItems: Array<{
    title: string;
    description: string;
  }>;
}

export interface FourCardGridSlide {
  type: 'four-card-grid';
  id: string;
  title: string;
  cards: Array<{
    number: number;
    title: string;
    body: string;
  }>;
}

export interface TimelineSlide {
  type: 'timeline';
  id: string;
  title: string;
  steps: Array<{
    label: string;
    description?: string;
  }>;
}

export interface CodeSlide {
  type: 'code';
  id: string;
  title: string;
  filename: string;
  code: string;
  language?: string;
}

export interface QuoteSlide {
  type: 'quote';
  id: string;
  title: string;
  quote: string;
  attribution: string;
}

export interface StepsListSlide {
  type: 'steps-list';
  id: string;
  title: string;
  steps: Array<{
    title: string;
    description: string;
  }>;
}

export interface DiagramSlide {
  type: 'diagram';
  id: string;
  title: string;
  nodes: Array<{
    label: string;
    description?: string;
  }>;
  flowType?: 'horizontal' | 'vertical' | 'cycle';
}

export interface QASlide {
  type: 'qa';
  id: string;
  title: string;
  mainText: string;
  subText?: string;
}

export type Slide =
  | CoverSlide
  | ImpactSlide
  | SectionDividerSlide
  | TwoColumnSlide
  | FourCardGridSlide
  | TimelineSlide
  | CodeSlide
  | QuoteSlide
  | StepsListSlide
  | DiagramSlide
  | QASlide;
