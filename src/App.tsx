/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Laptop, Code, Network, Database, FileCode, Coffee, Globe, BookOpen, 
  ArrowRight, Sparkles, Filter, CheckCircle2, ChevronRight, Key, X, Info
} from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SubjectDetail from './components/SubjectDetail';
import PracticalDetail from './components/PracticalDetail';
import TeacherPanel from './components/TeacherPanel';
import { Subject, Practical, Theme } from './types';
import { INITIAL_SUBJECTS, INITIAL_PRACTICALS } from './data/initialData';

const getSubjectIcon = (iconName: string) => {
  switch (iconName) {
    case 'Code': return <Code className="w-6 h-6 text-blue-500" />;
    case 'Network': return <Network className="w-6 h-6 text-indigo-500" />;
    case 'Database': return <Database className="w-6 h-6 text-emerald-500" />;
    case 'FileCode': return <FileCode className="w-6 h-6 text-amber-500" />;
    case 'Coffee': return <Coffee className="w-6 h-6 text-rose-500" />;
    case 'Globe': return <Globe className="w-6 h-6 text-sky-500" />;
    default: return <BookOpen className="w-6 h-6 text-blue-500" />;
  }
};

export default function App() {
  // Theme Management
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = localStorage.getItem('theme');
    if (saved === 'light' || saved === 'dark') return saved;
    return 'dark'; // Elegant Dark theme default
  });

  // Load and persist subjects/practicals in LocalStorage for persistence
  const [subjects, setSubjects] = useState<Subject[]>(() => {
    const saved = localStorage.getItem('eduspace_subjects');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_SUBJECTS;
  });

  const [practicals, setPracticals] = useState<Practical[]>(() => {
    const saved = localStorage.getItem('eduspace_practicals');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_PRACTICALS;
  });

  // UI state controllers
  const [currentView, setCurrentView] = useState<'home' | 'subjects' | 'subject-detail' | 'practical-detail' | 'teacher-panel'>('home');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [selectedPracticalId, setSelectedPracticalId] = useState<string>('');
  const [selectedSemester, setSelectedSemester] = useState<number | 'all'>('all');

  // Teacher Authentication state
  const [isTeacher, setIsTeacher] = useState<boolean>(() => {
    return localStorage.getItem('is_teacher_logged_in') === 'true';
  });
  const [showLoginModal, setShowLoginModal] = useState<boolean>(false);
  const [loginUsername, setLoginUsername] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string | null>(null);

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('eduspace_subjects', JSON.stringify(subjects));
  }, [subjects]);

  useEffect(() => {
    localStorage.setItem('eduspace_practicals', JSON.stringify(practicals));
  }, [practicals]);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  // Auth Operations
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginUsername.trim().toLowerCase() === 'admin' && loginPassword === 'admin') {
      setIsTeacher(true);
      localStorage.setItem('is_teacher_logged_in', 'true');
      setShowLoginModal(false);
      setLoginError(null);
      setLoginUsername('');
      setLoginPassword('');
    } else {
      setLoginError('Invalid Username or Password! (Hint: use admin / admin)');
    }
  };

  const handleLogout = () => {
    setIsTeacher(false);
    localStorage.setItem('is_teacher_logged_in', 'false');
    if (currentView === 'teacher-panel') {
      setCurrentView('home');
    }
  };

  // Navigations
  const handleSelectSubject = (id: string) => {
    setSelectedSubjectId(id);
    setCurrentView('subject-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPractical = (pId: string, sId?: string) => {
    if (sId) {
      setSelectedSubjectId(sId);
    }
    setSelectedPracticalId(pId);
    setCurrentView('practical-detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Subject Addition from Panel
  const handleAddSubject = (newSub: Subject) => {
    setSubjects([...subjects, newSub]);
  };

  // Practical operations from Panel
  const handleAddPractical = (newP: Practical) => {
    setPracticals([...practicals, newP]);
  };

  const handleUpdatePractical = (updatedP: Practical) => {
    setPracticals(practicals.map(p => p.id === updatedP.id ? updatedP : p));
  };

  const handleDeletePractical = (pId: string) => {
    setPracticals(practicals.filter(p => p.id !== pId));
    if (selectedPracticalId === pId) {
      setSelectedPracticalId('');
      setCurrentView('subject-detail');
    }
  };

  // Navigation handlers
  const handleNavigateHome = () => {
    setCurrentView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateSubjects = () => {
    setCurrentView('subjects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateTeacherPanel = () => {
    if (isTeacher) {
      setCurrentView('teacher-panel');
    } else {
      setShowLoginModal(true);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Pagination getters
  const currentSubjectPracticals = practicals.filter(p => p.subjectId === selectedSubjectId);
  const currentPracticalIdx = currentSubjectPracticals.findIndex(p => p.id === selectedPracticalId);
  
  const hasPrev = currentPracticalIdx > 0;
  const hasNext = currentPracticalIdx < currentSubjectPracticals.length - 1;

  const handlePrevPractical = () => {
    if (hasPrev) {
      setSelectedPracticalId(currentSubjectPracticals[currentPracticalIdx - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPractical = () => {
    if (hasNext) {
      setSelectedPracticalId(currentSubjectPracticals[currentPracticalIdx + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Filter subjects based on selected semester
  const filteredSubjects = selectedSemester === 'all'
    ? subjects
    : subjects.filter(s => s.semester === selectedSemester);

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-200 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans">
      {/* Navigation */}
      <Navbar
        theme={theme}
        onToggleTheme={handleToggleTheme}
        isTeacher={isTeacher}
        onLogoutTeacher={handleLogout}
        onOpenLogin={() => setShowLoginModal(true)}
        onNavigateHome={handleNavigateHome}
        onNavigateSubjects={handleNavigateSubjects}
        onNavigateTeacherPanel={handleNavigateTeacherPanel}
        allSubjects={subjects}
        allPracticals={practicals}
        onSelectPractical={handleSelectPractical}
      />

      {/* Main Content Areas */}
      <main className="flex-grow">
        
        {/* HOMEPAGE LANDING */}
        {currentView === 'home' && (
          <div className="animate-fade-in">
            {/* HERO SECTION */}
            <div className="relative py-20 md:py-28 overflow-hidden border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 transition-colors duration-200">
              {/* background grids & glows */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)]" />
              <div className="absolute right-1/4 top-1/4 -mt-12 w-96 h-96 rounded-full bg-blue-500/10 dark:bg-blue-500/5 blur-3xl pointer-events-none" />
              
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                
                {/* Left Hero Text */}
                <div className="space-y-6 text-left">
                  <div className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-xl border border-blue-150 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-950/25 text-xs font-semibold text-blue-600 dark:text-blue-400">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Distraction-Free Code Repository</span>
                  </div>
                  
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-black font-heading text-slate-900 dark:text-white tracking-tight leading-tight">
                    Learn Practical <br className="hidden md:inline" />
                    <span className="text-blue-600 dark:text-blue-500 bg-clip-text">Programming Smarter</span>
                  </h1>
                  
                  <p className="text-sm md:text-base text-slate-500 dark:text-slate-400 max-w-lg leading-relaxed">
                    Access high-quality practical programs taught during laboratory sessions anytime from any device. Copy clean code, study logical algorithms, and prepare for viva examinations flawlessly.
                  </p>
                  
                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={handleNavigateSubjects}
                      className="px-6 py-3 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white text-sm transition-all shadow-md shadow-blue-500/10 flex items-center space-x-2 cursor-pointer"
                      id="hero-btn-browse"
                    >
                      <span>Browse Subjects</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => handleSelectSubject(subjects[0]?.id || '')}
                      className="px-6 py-3 rounded-xl font-bold border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-850 text-slate-700 dark:text-slate-300 text-sm transition-colors cursor-pointer"
                      id="hero-btn-latest"
                    >
                      Latest Practicals
                    </button>
                  </div>
                </div>

                {/* Right Hero Illustration: Interactive IDE Layout */}
                <div className="hidden lg:block relative select-none">
                  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/80 shadow-2xl overflow-hidden p-1.5 relative">
                    {/* Top bar */}
                    <div className="flex items-center justify-between px-4 py-2 bg-white dark:bg-slate-900/95 border-b border-slate-200 dark:border-slate-800 rounded-t-xl">
                      <div className="flex space-x-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                      </div>
                      <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500 font-semibold">EduSpace IDE - py_demo.py</span>
                      <div className="w-8 h-2 bg-slate-100 dark:bg-slate-800 rounded" />
                    </div>

                    {/* Editor Content mockup */}
                    <div className="p-5 font-mono text-xs text-left space-y-2 h-72 overflow-y-auto">
                      <div className="text-slate-500 italic"># Python Dictionary Manipulation</div>
                      <div>
                        <span className="text-rose-500 font-semibold">import</span> string
                      </div>
                      <div className="text-slate-400">
                        <span className="text-rose-500 font-semibold">def</span> <span className="text-blue-500 font-bold">word_frequency</span>(text):
                      </div>
                      <div className="pl-4">
                        <span className="text-slate-400">clean_txt = text.lower()</span>
                      </div>
                      <div className="pl-4 text-slate-400">
                        <span className="text-slate-400">freq = {}</span>
                      </div>
                      <div className="pl-4 text-slate-400">
                        <span className="text-rose-500 font-semibold">for</span> word <span className="text-rose-500 font-semibold">in</span> clean_txt.split():
                      </div>
                      <div className="pl-8 text-slate-400">
                        freq[word] = freq.get(word, <span className="text-sky-500">0</span>) + <span className="text-sky-500">1</span>
                      </div>
                      <div className="pl-4">
                        <span className="text-rose-500 font-semibold">return</span> freq
                      </div>
                      <div>&nbsp;</div>
                      <div className="text-slate-500 italic"># Simulated standard output</div>
                      <div className="text-emerald-500 bg-slate-950 p-2.5 rounded-lg border border-slate-850/50 mt-1">
                        &gt; {`{'python': 3, 'is': 3, 'awesome': 1}`}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* SUBJECT CARDS SECTION */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
              <div className="max-w-3xl mx-auto space-y-3 mb-12">
                <h2 className="text-2xl md:text-3xl font-black font-heading tracking-tight text-slate-900 dark:text-white">
                  Academic Subject Repositories
                </h2>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Select a B.Sc. Information Technology module to browse its full syllabus index of practical codes.
                </p>

                {/* Semester filter tabs */}
                <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
                  <span className="text-xs font-semibold text-slate-400 mr-2 flex items-center gap-1">
                    <Filter className="w-3.5 h-3.5" /> Filter Semester:
                  </span>
                  {(['all', 1, 2, 3, 4] as const).map((sem) => (
                    <button
                      key={sem}
                      onClick={() => setSelectedSemester(sem)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                        selectedSemester === sem
                          ? 'bg-blue-600 text-white border-blue-600 shadow'
                          : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900'
                      }`}
                    >
                      {sem === 'all' ? 'All Semesters' : `Semester ${sem}`}
                    </button>
                  ))}
                </div>
              </div>

              {/* Subject Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="homepage-subjects-grid">
                {filteredSubjects.map((sub) => {
                  const subPracticals = practicals.filter(p => p.subjectId === sub.id);
                  return (
                    <div
                      key={sub.id}
                      onClick={() => handleSelectSubject(sub.id)}
                      className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg hover:shadow-blue-500/5 hover:border-blue-500 dark:hover:border-blue-500 cursor-pointer transition-all flex flex-col justify-between text-left group"
                    >
                      <div className="space-y-4">
                        {/* Header icon / Sem */}
                        <div className="flex items-center justify-between">
                          <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-center shadow-inner">
                            {getSubjectIcon(sub.icon)}
                          </div>
                          <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                            Semester {sub.semester}
                          </span>
                        </div>

                        {/* Title */}
                        <div className="space-y-1.5">
                          <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {sub.name}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                            {sub.description}
                          </p>
                        </div>
                      </div>

                      {/* Footer info */}
                      <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                        <span className="font-semibold text-slate-600 dark:text-slate-300">
                          {subPracticals.length} Practical Programs
                        </span>
                        <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                          Open Repo <ChevronRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* PLATFORM FEATURES INFOGRAPHIC (No terminal larping, just solid values) */}
            <div className="border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/20 py-16">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
                    <Laptop className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Clean GitHub-like Code</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      All laboratory programs are presented with proper code indentation, line numbers, and clean color syntax tokens.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Viva Preparation Guide</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Every program features collapsible questions and common compiler errors so you excel in oral and practical exams.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white">Dynamic Downloads</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                      Download individual codes directly as C, CPP, PY, SQL, or Java source files for offline laboratory compiling.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ALL SUBJECTS INDEX */}
        {currentView === 'subjects' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <div className="text-left max-w-2xl mb-8 space-y-2">
              <h1 className="text-3xl font-black font-heading text-slate-900 dark:text-white tracking-tight">
                Curriculum Modules
              </h1>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Explore individual subject codes, verification status, and program counts spanning all semesters of B.Sc. IT.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {subjects.map((sub) => {
                const subPracticals = practicals.filter(p => p.subjectId === sub.id);
                return (
                  <div
                    key={sub.id}
                    onClick={() => handleSelectSubject(sub.id)}
                    className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:shadow-lg hover:border-blue-500 hover:shadow-blue-500/5 cursor-pointer transition-all flex flex-col justify-between text-left group"
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800/60 flex items-center justify-center shadow-inner">
                          {getSubjectIcon(sub.icon)}
                        </div>
                        <span className="px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase bg-blue-50 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300">
                          Semester {sub.semester}
                        </span>
                      </div>

                      <div className="space-y-1.5">
                        <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                          {sub.name}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                          {sub.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-slate-600 dark:text-slate-300">
                        {subPracticals.length} Practical Programs
                      </span>
                      <span className="font-bold text-blue-600 dark:text-blue-400 flex items-center gap-0.5 group-hover:translate-x-1 transition-transform">
                        Open Repo <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* SUBJECT DETAIL */}
        {currentView === 'subject-detail' && (
          <SubjectDetail
            subject={subjects.find(s => s.id === selectedSubjectId) || subjects[0]}
            practicals={practicals.filter(p => p.subjectId === selectedSubjectId)}
            onSelectPractical={(pId) => handleSelectPractical(pId)}
            onBack={() => setCurrentView('home')}
            isTeacher={isTeacher}
            onAddPractical={(sId) => {
              setSelectedSubjectId(sId);
              setCurrentView('teacher-panel');
            }}
          />
        )}

        {/* PRACTICAL DETAIL */}
        {currentView === 'practical-detail' && (
          <PracticalDetail
            practical={practicals.find(p => p.id === selectedPracticalId) || practicals[0]}
            subject={subjects.find(s => s.id === selectedSubjectId) || subjects[0]}
            theme={theme}
            onBackToSubject={() => setCurrentView('subject-detail')}
            onNavigateHome={handleNavigateHome}
            onPrevPractical={handlePrevPractical}
            onNextPractical={handleNextPractical}
            hasPrev={hasPrev}
            hasNext={hasNext}
          />
        )}

        {/* TEACHER PANEL COMPONENT */}
        {currentView === 'teacher-panel' && (
          <TeacherPanel
            subjects={subjects}
            practicals={practicals}
            onAddSubject={handleAddSubject}
            onAddPractical={handleAddPractical}
            onUpdatePractical={handleUpdatePractical}
            onDeletePractical={handleDeletePractical}
            onClosePanel={() => setCurrentView('home')}
          />
        )}

      </main>

      {/* Persistent Footer */}
      <Footer onNavigateHome={handleNavigateHome} onNavigateSubjects={handleNavigateSubjects} />

      {/* Simple Password Authentication Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xl relative">
            <button
              onClick={() => {
                setShowLoginModal(false);
                setLoginError(null);
                setLoginUsername('');
                setLoginPassword('');
              }}
              className="absolute right-4 top-4 p-1.5 rounded-lg text-slate-400 hover:text-slate-800 dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex flex-col items-center text-center space-y-4 mb-6">
              <div className="w-10 h-10 rounded-xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center shadow-inner">
                <Key className="w-5 h-5" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-slate-900 dark:text-white font-heading">
                  Teacher Authentication
                </h3>
                <p className="text-xs text-slate-400 max-w-[240px]">
                  Sign in with your campus credentials to modify codes and manage syllabus records.
                </p>
              </div>
            </div>

            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Username
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g., admin"
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="login-username"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1.5">
                  Password
                </label>
                <input
                  type="password"
                  required
                  placeholder="e.g., admin"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  id="login-password"
                />
              </div>

              {loginError && (
                <div className="text-[11px] font-semibold text-rose-600 dark:text-rose-400 text-center">
                  {loginError}
                </div>
              )}

              {/* Login Helper Note */}
              <div className="p-3 bg-blue-50/50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl text-[10px] text-blue-800 dark:text-blue-300 flex gap-2">
                <Info className="w-4 h-4 shrink-0 text-blue-500" />
                <span className="leading-normal">
                  <strong>Testing Info:</strong> Use username <strong>admin</strong> and password <strong>admin</strong> to sign in.
                </span>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 text-xs font-bold bg-blue-600 hover:bg-blue-700 text-white rounded-xl shadow-md uppercase tracking-wider transition-all"
                id="btn-login-submit"
              >
                Sign In
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
