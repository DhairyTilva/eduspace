/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, ArrowUpDown, Clock, ChevronRight, Calendar, User, ArrowLeft, Plus } from 'lucide-react';
import { Subject, Practical } from '../types';

interface SubjectDetailProps {
  subject: Subject;
  practicals: Practical[];
  onSelectPractical: (pId: string) => void;
  onBack: () => void;
  isTeacher: boolean;
  onAddPractical: (sId: string) => void;
}

export default function SubjectDetail({
  subject,
  practicals,
  onSelectPractical,
  onBack,
  isTeacher,
  onAddPractical,
}: SubjectDetailProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'number' | 'newest' | 'oldest' | 'alphabetical'>('number');

  // Filter practicals belonging to this subject
  const filtered = practicals.filter((p) => {
    const q = searchQuery.toLowerCase();
    return (
      p.title.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.language.toLowerCase().includes(q)
    );
  });

  // Sort practicals
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        // Mock sorting by latest date
        return new Date(b.lastUpdated).getTime() - new Date(a.lastUpdated).getTime();
      case 'oldest':
        return new Date(a.lastUpdated).getTime() - new Date(b.lastUpdated).getTime();
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      case 'number':
      default:
        return a.number - b.number;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Back to Subjects */}
      <button
        onClick={onBack}
        className="mb-6 flex items-center space-x-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
        id="btn-back-to-subjects"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Back to Subjects</span>
      </button>

      {/* Header Info */}
      <div className="mb-8 p-6 md:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm relative overflow-hidden">
        {/* Decorative background blur */}
        <div className="absolute right-0 top-0 -mt-8 -mr-8 w-32 h-32 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center space-x-3">
              <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300">
                Semester {subject.semester}
              </span>
              <span className="text-xs text-slate-400 font-mono">ID: {subject.id}</span>
            </div>
            <h1 className="text-3xl font-bold font-heading text-slate-900 dark:text-white tracking-tight">
              {subject.name}
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {subject.description}
            </p>

            {subject.teacherName && (
              <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 pt-1">
                <User className="w-4 h-4 text-blue-500" />
                <span>Instructor: <strong>{subject.teacherName}</strong></span>
              </div>
            )}
          </div>

          {/* Practical Stats Badge */}
          <div className="flex flex-row md:flex-col items-center justify-center p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 shrink-0 gap-2 md:gap-0">
            <span className="text-2xl font-black font-mono text-blue-600 dark:text-blue-400">
              {practicals.length}
            </span>
            <span className="text-xs font-medium text-slate-400 dark:text-slate-500 uppercase tracking-wider text-center">
              Total Practicals
            </span>
          </div>
        </div>
      </div>

      {/* Search & Sort Panel */}
      <div className="mb-6 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
        {/* Internal Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={`Search practicals in ${subject.name}...`}
            className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            id="subject-search-input"
          />
        </div>

        {/* Sorting Dropdown & Add Program */}
        <div className="flex items-center space-x-3 shrink-0">
          <div className="flex items-center space-x-2 bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 px-3 py-2 text-xs text-slate-500 dark:text-slate-400 font-medium">
            <ArrowUpDown className="w-3.5 h-3.5" />
            <span>Sort by:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-transparent text-slate-900 dark:text-white focus:outline-none cursor-pointer font-semibold"
              id="subject-sort-select"
            >
              <option value="number">Practical Number</option>
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
              <option value="alphabetical">Alphabetical</option>
            </select>
          </div>

          {/* Teacher Add Button */}
          {isTeacher && (
            <button
              onClick={() => onAddPractical(subject.id)}
              className="flex items-center space-x-1 px-3 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
              id="btn-add-practical-header"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Program</span>
            </button>
          )}
        </div>
      </div>

      {/* Practical Program Card Grid */}
      {sorted.length === 0 ? (
        <div className="py-16 text-center border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl bg-white dark:bg-slate-900/30">
          <p className="text-slate-400 text-sm">No practical programs match your search criteria.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="practical-cards-grid">
          {sorted.map((p) => (
            <div
              key={p.id}
              onClick={() => onSelectPractical(p.id)}
              className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-500 dark:hover:border-blue-500 bg-white dark:bg-slate-900 hover:shadow-md hover:shadow-blue-500/5 cursor-pointer transition-all flex flex-col justify-between group h-full"
            >
              <div className="space-y-2.5">
                {/* Number & Language Badge */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold font-mono text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded">
                    Practical #{p.number}
                  </span>
                  <span className="text-[10px] font-bold font-mono text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded px-2 py-0.5 bg-slate-50 dark:bg-slate-950">
                    {p.language}
                  </span>
                </div>

                {/* Title */}
                <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                  {p.title}
                </h3>

                {/* Short description */}
                <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {p.shortDescription}
                </p>
              </div>

              {/* Card Footer / Metadata */}
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-medium">
                <div className="flex items-center space-x-3">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    {p.estimatedReadingTime || '5 mins'}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5" />
                    {p.lastUpdated}
                  </span>
                </div>
                <span className="flex items-center gap-0.5 text-blue-600 dark:text-blue-400 font-bold group-hover:translate-x-1 transition-transform">
                  Open <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
