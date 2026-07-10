/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ArrowLeft, ArrowRight, Clock, Calendar, User, Download, FileText, 
  ChevronRight, Lightbulb, FileWarning, HelpCircle, ZoomIn, Eye, Terminal, BookOpen
} from 'lucide-react';
import { Practical, Subject } from '../types';
import CodeViewer from './CodeViewer';

interface PracticalDetailProps {
  practical: Practical;
  subject: Subject;
  theme: 'light' | 'dark';
  onBackToSubject: () => void;
  onNavigateHome: () => void;
  onPrevPractical: () => void;
  onNextPractical: () => void;
  hasPrev: boolean;
  hasNext: boolean;
}

export default function PracticalDetail({
  practical,
  subject,
  theme,
  onBackToSubject,
  onNavigateHome,
  onPrevPractical,
  onNextPractical,
  hasPrev,
  hasNext,
}: PracticalDetailProps) {
  const [zoomedOutput, setZoomedOutput] = useState(false);
  const [activeViva, setActiveViva] = useState<string | null>(null);

  // Dynamically download code using Blobs
  const downloadSourceFile = () => {
    let fileExtension = '.txt';
    const lang = practical.language.toLowerCase();
    
    if (lang.includes('c++')) fileExtension = '.cpp';
    else if (lang === 'c') fileExtension = '.c';
    else if (lang.includes('python')) fileExtension = '.py';
    else if (lang.includes('java')) fileExtension = '.java';
    else if (lang.includes('sql')) fileExtension = '.sql';
    else if (lang.includes('html')) fileExtension = '.html';
    else if (lang.includes('css')) fileExtension = '.css';
    else if (lang.includes('php')) fileExtension = '.php';
    else if (lang.includes('shell')) fileExtension = '.sh';

    const blob = new Blob([practical.code], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    
    // Clean filename
    const sanitizedTitle = practical.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .slice(0, 30);
    link.download = `p${practical.number}_${sanitizedTitle}${fileExtension}`;
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Split key points and algorithm into lists
  const keyPointsList = practical.keyPoints
    ? practical.keyPoints.split('\n').filter(p => p.trim() !== '')
    : [];

  const algorithmSteps = practical.algorithm
    ? practical.algorithm.split('\n').filter(s => s.trim() !== '')
    : [];

  const toggleViva = (id: string) => {
    setActiveViva(activeViva === id ? null : id);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Breadcrumb Navigation */}
      <nav className="mb-6 flex items-center space-x-2 text-xs font-medium text-slate-400 dark:text-slate-500">
        <button onClick={onNavigateHome} className="hover:text-blue-500 transition-colors">
          Home
        </button>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">
          Sem {subject.semester}
        </span>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <button onClick={onBackToSubject} className="hover:text-blue-500 transition-colors truncate max-w-[120px] md:max-w-none">
          {subject.name}
        </button>
        <ChevronRight className="w-3.5 h-3.5 shrink-0" />
        <span className="text-slate-800 dark:text-slate-200 font-semibold truncate max-w-[120px] md:max-w-none">
          Practical {practical.number}
        </span>
      </nav>

      {/* Main Title Section */}
      <div className="mb-8 pb-6 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row md:items-start md:justify-between gap-6">
        <div className="space-y-3">
          <div className="flex items-center space-x-2.5">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold font-mono bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
              Practical #{practical.number}
            </span>
            <span className="text-xs font-mono font-medium opacity-60">
              {practical.language}
            </span>
          </div>
          <h1 className="text-2xl md:text-3xl font-bold font-heading text-slate-900 dark:text-white tracking-tight">
            {practical.title}
          </h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-4xl">
            {practical.shortDescription}
          </p>

          {/* Metadata Grid */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 pt-1">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4 text-blue-500" />
              Est. Reading Time: <strong>{practical.estimatedReadingTime || '5 mins'}</strong>
            </span>
            <span className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-blue-500" />
              Updated: <strong>{practical.lastUpdated}</strong>
            </span>
            {subject.teacherName && (
              <span className="flex items-center gap-1.5">
                <User className="w-4 h-4 text-blue-500" />
                Verified by: <strong>{subject.teacherName}</strong>
              </span>
            )}
          </div>
        </div>

        {/* Back and Download buttons */}
        <div className="flex items-center space-x-3 shrink-0">
          <button
            onClick={onBackToSubject}
            className="px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-850 transition-colors flex items-center space-x-1.5"
            id="btn-back-subject"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Subject Page</span>
          </button>
          <button
            onClick={downloadSourceFile}
            className="px-4 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all flex items-center space-x-1.5"
            id="btn-download-code"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Source</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Content (Left) & Collapsible/Key info (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left 2 Columns: Core Study Information */}
        <div className="lg:col-span-2 space-y-8">
          {/* Aim & Objective Section */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm" id="sec-aim">
            <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 rounded bg-blue-600 dark:bg-blue-500" />
              1. Aim & Objective
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              {practical.aim}
            </p>
          </section>

          {/* Theory Section */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm" id="sec-theory">
            <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 rounded bg-blue-600 dark:bg-blue-500" />
              2. Core Theory
            </h2>
            <div className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line">
              {practical.theory}
            </div>
          </section>

          {/* Algorithm Section */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm" id="sec-algorithm">
            <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 rounded bg-blue-600 dark:bg-blue-500" />
              3. Logical Algorithm
            </h2>
            {algorithmSteps.length === 0 ? (
              <p className="text-xs text-slate-400">No algorithm specified.</p>
            ) : (
              <ol className="space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
                {algorithmSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center font-mono text-xs font-bold shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5 leading-normal">{step.replace(/^\d+\.\s*/, '')}</span>
                  </li>
                ))}
              </ol>
            )}
          </section>

          {/* Code Blocks Section */}
          <section id="sec-code" className="space-y-3">
            <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2 px-1">
              <span className="w-1.5 h-6 rounded bg-blue-600 dark:bg-blue-500" />
              4. Complete Source Code
            </h2>
            <CodeViewer code={practical.code} language={practical.language} theme={theme} />
          </section>

          {/* Output Section */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm" id="sec-output">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white flex items-center gap-2">
                <span className="w-1.5 h-6 rounded bg-blue-600 dark:bg-blue-500" />
                5. Simulated Program Output
              </h2>
              <button
                onClick={() => setZoomedOutput(!zoomedOutput)}
                className="flex items-center space-x-1 text-xs text-blue-600 dark:text-blue-400 font-semibold hover:underline"
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{zoomedOutput ? 'Collapse Output' : 'Zoom Output'}</span>
              </button>
            </div>

            {practical.outputType === 'text' ? (
              <div className={`rounded-xl overflow-hidden border border-slate-850 bg-slate-950 font-mono text-xs ${
                zoomedOutput ? 'max-h-none' : 'max-h-96'
              } overflow-y-auto`}>
                <div className="bg-slate-900/90 px-4 py-2 border-b border-slate-850 flex items-center justify-between select-none">
                  <div className="flex items-center space-x-1.5">
                    <Terminal className="w-3.5 h-3.5 text-blue-400" />
                    <span className="text-slate-400 font-semibold text-[10px] tracking-wider uppercase">Standard Console Output</span>
                  </div>
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 rounded-full bg-rose-500" />
                    <div className="w-2 h-2 rounded-full bg-amber-500" />
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  </div>
                </div>
                <pre className="p-4 text-emerald-400 overflow-x-auto whitespace-pre-wrap leading-relaxed">
                  {practical.outputContent || 'No simulated terminal logs entered.'}
                </pre>
              </div>
            ) : (
              <div className="relative group rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <img
                  src={practical.outputContent || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'}
                  alt="Program Output Screen"
                  referrerPolicy="no-referrer"
                  className={`w-full h-auto object-cover transition-transform ${zoomedOutput ? 'scale-100' : 'max-h-80 hover:scale-[1.02]'}`}
                />
                {!zoomedOutput && (
                  <div className="absolute inset-0 bg-black/25 backdrop-blur-[1px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="px-3 py-1.5 bg-slate-900/90 text-white rounded-lg text-xs font-semibold flex items-center space-x-1 shadow">
                      <Eye className="w-4 h-4" />
                      <span>Zoom View</span>
                    </span>
                  </div>
                )}
              </div>
            )}
          </section>

          {/* Explanation Section */}
          <section className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm" id="sec-explanation">
            <h2 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-3 flex items-center gap-2">
              <span className="w-1.5 h-6 rounded bg-blue-600 dark:bg-blue-500" />
              6. Line-by-Line Code Explanation
            </h2>
            <div className="text-sm text-slate-600 dark:text-slate-300 space-y-3 leading-relaxed whitespace-pre-line">
              {practical.explanation}
            </div>

            {/* Premium Tip Highlighted Note */}
            <div className="mt-5 p-4 rounded-xl border border-blue-150 bg-blue-50/40 dark:bg-blue-900/10 dark:border-blue-900/40 flex gap-3 text-sm">
              <Lightbulb className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <strong className="text-blue-800 dark:text-blue-300 font-semibold">Pro Lab Instruction:</strong>
                <p className="text-slate-600 dark:text-slate-300 text-xs">
                  Read this explanation line-by-line prior to typing code in the lab environment. Understanding memory locks, pointer variables, and imports helps you troubleshoot your code independently.
                </p>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Viva Questions, Common Errors & Observations */}
        <div className="space-y-6">
          {/* Section: Key Points & Observations */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <BookOpen className="w-4 h-4 text-blue-500" />
              Key Observations
            </h3>
            {keyPointsList.length === 0 ? (
              <p className="text-xs text-slate-400">No key points added yet.</p>
            ) : (
              <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
                {keyPointsList.map((pt, idx) => (
                  <li key={idx} className="flex gap-2">
                    <span className="text-blue-600 dark:text-blue-400 shrink-0 font-bold">•</span>
                    <span className="leading-normal">{pt}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Section: Common Errors & Solutions */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <FileWarning className="w-4 h-4 text-amber-500" />
              Common Lab Mistakes
            </h3>
            {(!practical.commonErrors || practical.commonErrors.length === 0) ? (
              <p className="text-xs text-slate-400">No common errors listed for this code block.</p>
            ) : (
              <div className="space-y-4">
                {practical.commonErrors.map((err) => (
                  <div key={err.id} className="space-y-1.5 border-l-2 border-rose-500 pl-3">
                    <h4 className="text-xs font-bold text-rose-600 dark:text-rose-400 leading-snug">
                      {err.error}
                    </h4>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                      <strong>Fix:</strong> {err.solution}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section: Viva Voce Questions */}
          <div className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm">
            <h3 className="text-sm font-black text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2 border-b border-slate-100 dark:border-slate-800 pb-2">
              <HelpCircle className="w-4 h-4 text-emerald-500" />
              Viva Preparation Q&As
            </h3>
            {(!practical.vivaQuestions || practical.vivaQuestions.length === 0) ? (
              <p className="text-xs text-slate-400">No viva questions compiled yet.</p>
            ) : (
              <div className="space-y-3">
                {practical.vivaQuestions.map((q) => {
                  const isOpen = activeViva === q.id;
                  return (
                    <div key={q.id} className="border border-slate-100 dark:border-slate-800/80 rounded-xl overflow-hidden">
                      <button
                        onClick={() => toggleViva(q.id)}
                        className="w-full text-left p-3 flex items-start justify-between bg-slate-50/50 dark:bg-slate-950/20 hover:bg-slate-100/50 dark:hover:bg-slate-950/40 transition-colors gap-2"
                      >
                        <span className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                          {q.question}
                        </span>
                        <span className="text-[10px] font-bold text-blue-500 shrink-0 uppercase pt-0.5 select-none">
                          {isOpen ? 'Hide' : 'Answer'}
                        </span>
                      </button>
                      {isOpen && (
                        <div className="p-3 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-medium">
                          {q.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Prev / Next Pagination Bar */}
      <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
        {hasPrev ? (
          <button
            onClick={onPrevPractical}
            className="flex items-center space-x-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline group"
            id="btn-prev-practical"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            <span>Previous Practical</span>
          </button>
        ) : (
          <span className="text-xs text-slate-400 dark:text-slate-500">First Practical</span>
        )}

        <button
          onClick={onBackToSubject}
          className="text-xs font-semibold text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white transition-colors"
        >
          View Subject Index
        </button>

        {hasNext ? (
          <button
            onClick={onNextPractical}
            className="flex items-center space-x-2 text-sm font-semibold text-blue-600 dark:text-blue-400 hover:underline group"
            id="btn-next-practical"
          >
            <span>Next Practical</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        ) : (
          <span className="text-xs text-slate-400 dark:text-slate-500">Last Practical</span>
        )}
      </div>
    </div>
  );
}
