/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Sun, Moon, Search, LogIn, LogOut, BookOpen, GraduationCap, Laptop } from 'lucide-react';
import { Subject, Practical } from '../types';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  isTeacher: boolean;
  onLogoutTeacher: () => void;
  onOpenLogin: () => void;
  onNavigateHome: () => void;
  onNavigateSubjects: () => void;
  onNavigateTeacherPanel: () => void;
  allSubjects: Subject[];
  allPracticals: Practical[];
  onSelectPractical: (pId: string, sId: string) => void;
}

export default function Navbar({
  theme,
  onToggleTheme,
  isTeacher,
  onLogoutTeacher,
  onOpenLogin,
  onNavigateHome,
  onNavigateSubjects,
  onNavigateTeacherPanel,
  allSubjects,
  allPracticals,
  onSelectPractical,
}: NavbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Find corresponding subject for details in search results
  const getSubjectName = (subjectId: string) => {
    return allSubjects.find((s) => s.id === subjectId)?.name || 'Subject';
  };

  // Perform search across title, shortDescription, language, aim, and code
  const filteredPracticals = searchQuery.trim()
    ? allPracticals.filter((p) => {
        const query = searchQuery.toLowerCase();
        return (
          p.title.toLowerCase().includes(query) ||
          p.shortDescription.toLowerCase().includes(query) ||
          p.language.toLowerCase().includes(query) ||
          p.aim.toLowerCase().includes(query) ||
          p.code.toLowerCase().includes(query)
        );
      })
    : [];

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-md transition-colors duration-200 border-b border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={onNavigateHome}
            className="flex items-center space-x-2.5 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded-lg p-1 group"
            id="nav-logo"
          >
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold shadow-md shadow-blue-500/10 group-hover:bg-blue-700 transition-colors">
              <Laptop className="w-5 h-5" />
            </div>
            <div className="text-left">
              <span className="text-lg font-bold font-heading text-slate-900 dark:text-white tracking-tight flex items-center gap-1.5">
                EduSpace
                <span className="text-[10px] font-medium tracking-widest uppercase px-1.5 py-0.5 rounded-md bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400">
                  B.Sc. IT
                </span>
              </span>
            </div>
          </button>

          {/* Center Links */}
          <nav className="hidden md:flex items-center space-x-6">
            <button
              onClick={onNavigateHome}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              id="nav-home"
            >
              Home
            </button>
            <button
              onClick={onNavigateSubjects}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
              id="nav-subjects"
            >
              Subjects
            </button>
            {isTeacher && (
              <button
                onClick={onNavigateTeacherPanel}
                className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline transition-colors flex items-center space-x-1"
                id="nav-teacher-panel"
              >
                <span>Teacher Panel</span>
              </button>
            )}
          </nav>

          {/* Right Action Bar */}
          <div className="flex items-center space-x-3">
            {/* Global Search Trigger */}
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white bg-slate-50/50 dark:bg-slate-950/20 transition-all flex items-center space-x-2 md:pr-4"
              id="global-search-trigger"
              title="Search Practicals"
            >
              <Search className="w-4 h-4" />
              <span className="text-xs font-normal text-slate-400 hidden md:inline">Search programs...</span>
            </button>

            {/* Light/Dark Toggle */}
            <button
              onClick={onToggleTheme}
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:text-slate-950 dark:hover:text-white bg-slate-50/50 dark:bg-slate-950/20 transition-all cursor-pointer"
              id="theme-toggle"
              title={theme === 'dark' ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Authentication Action */}
            {isTeacher ? (
              <button
                onClick={onLogoutTeacher}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors"
                id="btn-logout"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            ) : (
              <button
                onClick={onOpenLogin}
                className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-all shadow-sm"
                id="btn-login"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Teacher Login</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Global Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-start justify-center pt-[10vh] px-4">
          <div className="w-full max-w-2xl bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden flex flex-col max-h-[75vh]">
            {/* Input Header */}
            <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex items-center space-x-3 bg-slate-50/50 dark:bg-slate-950/10">
              <Search className="w-5 h-5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by title, code, language, or algorithm..."
                className="flex-1 bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none"
                autoFocus
                id="global-search-input"
              />
              <button
                onClick={() => {
                  setSearchOpen(false);
                  setSearchQuery('');
                }}
                className="px-2 py-1 rounded-md text-xs font-medium border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                ESC
              </button>
            </div>

            {/* Results Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {searchQuery.trim() === '' ? (
                <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                  <BookOpen className="w-10 h-10 mx-auto mb-2 opacity-55 text-blue-500" />
                  <p className="text-sm">Type to search programs and subjects instantly...</p>
                  <p className="text-xs opacity-70 mt-1">E.g., "Python dictionary", "roots", "SQL Joins", "Multithreading"</p>
                </div>
              ) : filteredPracticals.length === 0 ? (
                <div className="py-12 text-center text-slate-400 dark:text-slate-500">
                  <p className="text-sm font-medium">No practical programs found</p>
                  <p className="text-xs opacity-70 mt-1">Try searching another language or query term.</p>
                </div>
              ) : (
                <>
                  <div className="text-xs font-semibold text-slate-400 tracking-wider uppercase mb-1">
                    Matching Programs ({filteredPracticals.length})
                  </div>
                  <div className="space-y-2">
                    {filteredPracticals.map((p) => (
                      <button
                        key={p.id}
                        onClick={() => {
                          onSelectPractical(p.id, p.subjectId);
                          setSearchOpen(false);
                          setSearchQuery('');
                        }}
                        className="w-full text-left p-3 rounded-xl border border-slate-150 dark:border-slate-800/60 hover:border-blue-500 dark:hover:border-blue-400 bg-slate-50/30 dark:bg-slate-950/10 hover:bg-blue-50/10 dark:hover:bg-blue-950/10 transition-all flex items-start justify-between group"
                      >
                        <div className="space-y-1 pr-4">
                          <div className="flex items-center space-x-2">
                            <span className="text-[10px] font-bold font-mono text-blue-600 dark:text-blue-400 bg-blue-100/60 dark:bg-blue-900/30 px-1.5 py-0.5 rounded">
                              P{p.number}
                            </span>
                            <span className="text-sm font-semibold text-slate-800 dark:text-slate-200 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                              {p.title}
                            </span>
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                            {p.shortDescription}
                          </p>
                          <div className="text-[11px] text-slate-400">
                            {getSubjectName(p.subjectId)}
                          </div>
                        </div>
                        <span className="text-[10px] font-bold font-mono text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-slate-800 rounded px-2 py-0.5 whitespace-nowrap bg-white dark:bg-slate-900">
                          {p.language}
                        </span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
