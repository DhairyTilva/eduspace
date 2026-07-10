/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VivaQuestion {
  id: string;
  question: string;
  answer: string;
}

export interface CommonError {
  id: string;
  error: string;
  solution: string;
}

export interface Practical {
  id: string;
  subjectId: string;
  number: number;
  title: string;
  shortDescription: string;
  aim: string;
  theory: string;
  algorithm: string; // Multi-line text or numbered list
  language: string; // 'C' | 'C++' | 'Python' | 'Java' | 'JavaScript' | 'SQL' | 'HTML' | 'CSS' | 'PHP' | 'Shell Script'
  code: string;
  explanation: string; // HTML or Markdown or structured text
  outputType: 'text' | 'image';
  outputContent: string; // Either simulated terminal text or placeholder image path
  keyPoints: string; // Comma or newline separated points
  vivaQuestions: VivaQuestion[];
  commonErrors: CommonError[];
  estimatedReadingTime: string; // e.g., "5 mins"
  lastUpdated: string; // e.g., "July 10, 2026"
  isDraft?: boolean;
}

export interface Subject {
  id: string;
  name: string;
  icon: string; // Lucide icon name
  description: string;
  semester: number;
  teacherName?: string;
}

export type Theme = 'light' | 'dark';

export interface SearchResult {
  practical: Practical;
  subject: Subject;
}
