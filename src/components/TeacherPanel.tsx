/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Plus, Edit, Trash2, Check, BookOpen, FileText, Code, Eye, 
  HelpCircle, AlertTriangle, ArrowLeft, Save, FolderPlus, Info
} from 'lucide-react';
import { Subject, Practical, VivaQuestion, CommonError } from '../types';

interface TeacherPanelProps {
  subjects: Subject[];
  practicals: Practical[];
  onAddSubject: (newSubject: Subject) => void;
  onAddPractical: (newPractical: Practical) => void;
  onUpdatePractical: (updatedPractical: Practical) => void;
  onDeletePractical: (pId: string) => void;
  onClosePanel: () => void;
}

export default function TeacherPanel({
  subjects,
  practicals,
  onAddSubject,
  onAddPractical,
  onUpdatePractical,
  onDeletePractical,
  onClosePanel,
}: TeacherPanelProps) {
  // Tabs: 'subjects' | 'practicals'
  const [activeTab, setActiveTab] = useState<'subjects' | 'practicals'>('practicals');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(subjects[0]?.id || '');

  // Form states: Create/Edit Subject
  const [showSubjectForm, setShowSubjectForm] = useState(false);
  const [newSubName, setNewSubName] = useState('');
  const [newSubDesc, setNewSubDesc] = useState('');
  const [newSubSem, setNewSubSem] = useState(1);
  const [newSubTeacher, setNewSubTeacher] = useState('');

  // Form states: Create/Edit Practical
  const [editingPractical, setEditingPractical] = useState<Practical | null>(null);
  const [isCreatingNewPractical, setIsCreatingNewPractical] = useState(false);

  // Structured practical fields
  const [pNumber, setPNumber] = useState<number>(1);
  const [pTitle, setPTitle] = useState('');
  const [pShortDesc, setPShortDesc] = useState('');
  const [pAim, setPAim] = useState('');
  const [pTheory, setPTheory] = useState('');
  const [pAlgorithm, setPAlgorithm] = useState('');
  const [pLanguage, setPLanguage] = useState('C');
  const [pCode, setPCode] = useState('');
  const [pExplanation, setPExplanation] = useState('');
  const [pOutputType, setPOutputType] = useState<'text' | 'image'>('text');
  const [pOutputContent, setPOutputContent] = useState('');
  const [pKeyPoints, setPKeyPoints] = useState('');
  const [isDraft, setIsDraft] = useState(false);

  // Lists for Viva and Errors inside the editor
  const [vivaList, setVivaList] = useState<VivaQuestion[]>([]);
  const [newVivaQ, setNewVivaQ] = useState('');
  const [newVivaA, setNewVivaA] = useState('');

  const [errorList, setErrorList] = useState<CommonError[]>([]);
  const [newErrText, setNewErrText] = useState('');
  const [newErrSol, setNewErrSol] = useState('');

  // Notifications
  const [notification, setNotification] = useState<string | null>(null);

  const showNotification = (msg: string) => {
    setNotification(msg);
    setTimeout(() => setNotification(null), 3000);
  };

  // Handle adding a subject
  const handleCreateSubject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSubName.trim()) return;

    const newId = newSubName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    if (subjects.some(s => s.id === newId)) {
      showNotification('Subject name already exists!');
      return;
    }

    const sub: Subject = {
      id: newId,
      name: newSubName,
      icon: 'Code',
      description: newSubDesc,
      semester: Number(newSubSem),
      teacherName: newSubTeacher || 'Unknown Instructor',
    };

    onAddSubject(sub);
    setSelectedSubjectId(newId);
    setShowSubjectForm(false);
    setNewSubName('');
    setNewSubDesc('');
    setNewSubSem(1);
    setNewSubTeacher('');
    showNotification('Subject created successfully!');
  };

  // Populate editor form for edit mode
  const startEditPractical = (p: Practical) => {
    setEditingPractical(p);
    setIsCreatingNewPractical(false);

    setPNumber(p.number);
    setPTitle(p.title);
    setPShortDesc(p.shortDescription);
    setPAim(p.aim);
    setPTheory(p.theory);
    setPAlgorithm(p.algorithm);
    setPLanguage(p.language);
    setPCode(p.code);
    setPExplanation(p.explanation);
    setPOutputType(p.outputType);
    setPOutputContent(p.outputContent);
    setPKeyPoints(p.keyPoints || '');
    setIsDraft(p.isDraft || false);
    setVivaList(p.vivaQuestions || []);
    setErrorList(p.commonErrors || []);
  };

  // Initialize form for adding mode
  const startCreatePractical = () => {
    setEditingPractical(null);
    setIsCreatingNewPractical(true);

    // Auto-calculate next practical number
    const subPracticals = practicals.filter(p => p.subjectId === selectedSubjectId);
    const nextNum = subPracticals.length > 0 ? Math.max(...subPracticals.map(p => p.number)) + 1 : 1;

    setPNumber(nextNum);
    setPTitle('');
    setPShortDesc('');
    setPAim('');
    setPTheory('');
    setPAlgorithm('');
    setPLanguage('C');
    setPCode('');
    setPExplanation('');
    setPOutputType('text');
    setPOutputContent('');
    setPKeyPoints('');
    setIsDraft(false);
    setVivaList([]);
    setErrorList([]);
  };

  // Add a Viva question to current list
  const handleAddViva = () => {
    if (!newVivaQ.trim() || !newVivaA.trim()) return;
    const v: VivaQuestion = {
      id: Date.now().toString(),
      question: newVivaQ,
      answer: newVivaA,
    };
    setVivaList([...vivaList, v]);
    setNewVivaQ('');
    setNewVivaA('');
  };

  const handleRemoveViva = (id: string) => {
    setVivaList(vivaList.filter(v => v.id !== id));
  };

  // Add a Common Error to current list
  const handleAddError = () => {
    if (!newErrText.trim() || !newErrSol.trim()) return;
    const err: CommonError = {
      id: Date.now().toString(),
      error: newErrText,
      solution: newErrSol,
    };
    setErrorList([...errorList, err]);
    setNewErrText('');
    setNewErrSol('');
  };

  const handleRemoveError = (id: string) => {
    setErrorList(errorList.filter(e => e.id !== id));
  };

  // Save changes
  const handleSavePractical = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim() || !pCode.trim()) {
      showNotification('Title and Program Code are required!');
      return;
    }

    const practicalData: Practical = {
      id: editingPractical ? editingPractical.id : `p-${Date.now()}`,
      subjectId: selectedSubjectId,
      number: Number(pNumber),
      title: pTitle,
      shortDescription: pShortDesc,
      aim: pAim,
      theory: pTheory,
      algorithm: pAlgorithm,
      language: pLanguage,
      code: pCode,
      explanation: pExplanation,
      outputType: pOutputType,
      outputContent: pOutputContent || 'Program executed successfully without error console logs.',
      keyPoints: pKeyPoints,
      vivaQuestions: vivaList,
      commonErrors: errorList,
      estimatedReadingTime: `${Math.ceil(pCode.split('\n').length / 8) + 2} mins`,
      lastUpdated: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      isDraft,
    };

    if (editingPractical) {
      onUpdatePractical(practicalData);
      showNotification('Practical updated successfully!');
    } else {
      onAddPractical(practicalData);
      showNotification('New practical published successfully!');
    }

    // Reset editing state
    setEditingPractical(null);
    setIsCreatingNewPractical(false);
  };

  const handleDelete = (pId: string) => {
    if (confirm('Are you sure you want to delete this practical? This action cannot be undone.')) {
      onDeletePractical(pId);
      showNotification('Practical deleted successfully!');
    }
  };

  const selectedSubject = subjects.find(s => s.id === selectedSubjectId);
  const currentSubjectPracticals = practicals.filter(p => p.subjectId === selectedSubjectId);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      {/* Back to Home Panel Header */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onClosePanel}
          className="flex items-center space-x-2 text-sm font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-colors group"
          id="btn-close-teacher-panel"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>Exit Teacher Workspace</span>
        </button>

        {notification && (
          <div className="px-4 py-2 text-xs font-bold bg-blue-100 dark:bg-blue-900/60 text-blue-800 dark:text-blue-300 border border-blue-200 dark:border-blue-800 rounded-xl animate-bounce">
            {notification}
          </div>
        )}
      </div>

      {/* Editor Active Panel */}
      {isCreatingNewPractical || editingPractical ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm">
          <div className="mb-6 pb-4 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between">
            <div>
              <span className="text-xs font-bold font-mono text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                {selectedSubject?.name} Management
              </span>
              <h1 className="text-xl md:text-2xl font-bold text-slate-900 dark:text-white font-heading mt-1">
                {editingPractical ? `Edit Practical #${pNumber}` : 'Create New Practical Program'}
              </h1>
            </div>
            <button
              onClick={() => {
                setEditingPractical(null);
                setIsCreatingNewPractical(false);
              }}
              className="text-xs font-semibold text-slate-400 hover:text-slate-800 dark:hover:text-white border border-slate-200 dark:border-slate-800 px-3 py-2 rounded-xl"
            >
              Cancel Edit
            </button>
          </div>

          <form onSubmit={handleSavePractical} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Practical Number */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Practical Number *
                </label>
                <input
                  type="number"
                  required
                  value={pNumber}
                  onChange={(e) => setPNumber(Number(e.target.value))}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Title */}
              <div className="md:col-span-2">
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Practical Title *
                </label>
                <input
                  type="text"
                  required
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="e.g., Implement Doubly Linked List Traversal"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Short Description */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                Short Overview Summary *
              </label>
              <input
                type="text"
                required
                value={pShortDesc}
                onChange={(e) => setPShortDesc(e.target.value)}
                placeholder="Give a brief 1-line description of what this program does."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Aim & Objective */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                Program Aim / Objective
              </label>
              <textarea
                value={pAim}
                onChange={(e) => setPAim(e.target.value)}
                rows={2}
                placeholder="Write the precise laboratory objective of this practical..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Theory */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                Laboratory Theory / Foundations
              </label>
              <textarea
                value={pTheory}
                onChange={(e) => setPTheory(e.target.value)}
                rows={4}
                placeholder="Explain the background logic, data structures, and mathematics..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Algorithm */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-1">
                Logical Steps / Algorithm
              </label>
              <span className="text-[10px] text-slate-400 block mb-2">Enter each algorithm step on a new line. No need to prefix with numbers.</span>
              <textarea
                value={pAlgorithm}
                onChange={(e) => setPAlgorithm(e.target.value)}
                rows={4}
                placeholder="Step 1: Start&#10;Step 2: Read dynamic variables&#10;Step 3: Perform math loop..."
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Programming Language */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Programming Language *
                </label>
                <select
                  value={pLanguage}
                  onChange={(e) => setPLanguage(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="C">C</option>
                  <option value="C++">C++</option>
                  <option value="Python">Python</option>
                  <option value="Java">Java</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="SQL">SQL</option>
                  <option value="HTML">HTML</option>
                  <option value="CSS">CSS</option>
                  <option value="PHP">PHP</option>
                  <option value="Shell Script">Shell Script</option>
                </select>
              </div>

              {/* Status Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Publishing Status
                </label>
                <select
                  value={isDraft ? 'draft' : 'published'}
                  onChange={(e) => setIsDraft(e.target.value === 'draft')}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="published">Publish Instantly</option>
                  <option value="draft">Save as Draft</option>
                </select>
              </div>

              {/* Key points */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Observations / Key Points
                </label>
                <textarea
                  value={pKeyPoints}
                  onChange={(e) => setPKeyPoints(e.target.value)}
                  rows={2}
                  placeholder="One observation per line..."
                  className="w-full px-4.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Program Code Block */}
            <div>
              <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                Source Code *
              </label>
              <textarea
                value={pCode}
                onChange={(e) => setPCode(e.target.value)}
                rows={12}
                required
                placeholder={`#include <stdio.h>\n\nint main() {\n    // Paste code here...\n}`}
                className="w-full px-4 py-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-emerald-400 font-mono text-xs focus:outline-none focus:ring-2 focus:ring-blue-500 leading-relaxed"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Output Type */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Console Output Mode
                </label>
                <div className="flex space-x-4 mb-3 text-xs">
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      checked={pOutputType === 'text'}
                      onChange={() => setPOutputType('text')}
                    />
                    <span>Simulated Terminal Output Text</span>
                  </label>
                  <label className="flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="radio"
                      checked={pOutputType === 'image'}
                      onChange={() => setPOutputType('image')}
                    />
                    <span>External Output Image URL</span>
                  </label>
                </div>
                <textarea
                  value={pOutputContent}
                  onChange={(e) => setPOutputContent(e.target.value)}
                  rows={4}
                  placeholder={
                    pOutputType === 'text'
                      ? 'Enter program execution outputs...'
                      : 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
                  }
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white font-mono focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Line Explanation */}
              <div>
                <label className="block text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-2">
                  Line-by-Line Core Explanation
                </label>
                <textarea
                  value={pExplanation}
                  onChange={(e) => setPExplanation(e.target.value)}
                  rows={6}
                  placeholder="Lines 1-4: Include packages...&#10;Lines 6-10: Intialize double floats...&#10;Lines 12-25: Print real and distinct twin quadratic roots..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Nested Lists: Viva Questions & Common Errors */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100 dark:border-slate-800">
              {/* Viva Section inside creator */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                  <HelpCircle className="w-4 h-4 text-emerald-500" />
                  Manage Viva Preparation Questions
                </h3>
                
                {/* Seed List */}
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {vivaList.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No custom Viva questions added yet.</p>
                  ) : (
                    vivaList.map((v) => (
                      <div key={v.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-850 flex items-start justify-between gap-2">
                        <div className="text-xs space-y-1">
                          <p className="font-bold text-slate-800 dark:text-slate-200">Q: {v.question}</p>
                          <p className="text-slate-500 dark:text-slate-400">A: {v.answer}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveViva(v.id)}
                          className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 p-1 rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Form to append */}
                <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl space-y-2 bg-slate-50/50 dark:bg-slate-950/5">
                  <input
                    type="text"
                    value={newVivaQ}
                    onChange={(e) => setNewVivaQ(e.target.value)}
                    placeholder="Enter Viva Question..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                  />
                  <textarea
                    value={newVivaA}
                    onChange={(e) => setNewVivaA(e.target.value)}
                    rows={2}
                    placeholder="Enter Viva Answer..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddViva}
                    className="w-full py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white"
                  >
                    Add Viva Question
                  </button>
                </div>
              </div>

              {/* Common Errors inside creator */}
              <div className="space-y-4">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4 text-amber-500" />
                  Manage Common Mistakes & Fixes
                </h3>

                {/* Seed List */}
                <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                  {errorList.length === 0 ? (
                    <p className="text-xs text-slate-400 italic">No custom common errors added yet.</p>
                  ) : (
                    errorList.map((err) => (
                      <div key={err.id} className="p-3 bg-slate-50 dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-850 flex items-start justify-between gap-2">
                        <div className="text-xs space-y-1">
                          <p className="font-bold text-rose-600 dark:text-rose-400">Mistake: {err.error}</p>
                          <p className="text-slate-500 dark:text-slate-400">Fix: {err.solution}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleRemoveError(err.id)}
                          className="text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/20 p-1 rounded-lg"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))
                  )}
                </div>

                {/* Form to append */}
                <div className="p-3 border border-slate-100 dark:border-slate-800 rounded-xl space-y-2 bg-slate-50/50 dark:bg-slate-950/5">
                  <input
                    type="text"
                    value={newErrText}
                    onChange={(e) => setNewErrText(e.target.value)}
                    placeholder="Identify Mistake (e.g., Missing semicolon)..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                  />
                  <textarea
                    value={newErrSol}
                    onChange={(e) => setNewErrSol(e.target.value)}
                    rows={2}
                    placeholder="Provide Solution to Student..."
                    className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleAddError}
                    className="w-full py-1.5 text-[10px] font-bold uppercase tracking-wider rounded-lg bg-amber-600 hover:bg-amber-700 text-white"
                  >
                    Add Error Helper
                  </button>
                </div>
              </div>
            </div>

            {/* Submission buttons */}
            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end space-x-3">
              <button
                type="button"
                onClick={() => {
                  setEditingPractical(null);
                  setIsCreatingNewPractical(false);
                }}
                className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 bg-white dark:bg-slate-900"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white shadow flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save Practical Program</span>
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Column: Subjects & Quick Create */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100 dark:border-slate-800">
                <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-blue-500" />
                  Select Subject
                </h3>
                <button
                  onClick={() => setShowSubjectForm(!showSubjectForm)}
                  className="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400"
                  title="Create New Subject"
                >
                  <FolderPlus className="w-4 h-4" />
                </button>
              </div>

              {/* Create Subject Inline Popover */}
              {showSubjectForm && (
                <form onSubmit={handleCreateSubject} className="mb-4 p-3 border border-blue-100 dark:border-blue-900/40 rounded-xl bg-blue-50/20 dark:bg-blue-950/10 space-y-3 animate-fade-in">
                  <h4 className="text-xs font-bold text-blue-800 dark:text-blue-300">Add New Subject</h4>
                  <input
                    type="text"
                    required
                    placeholder="Subject Name (e.g., Operating Systems)"
                    value={newSubName}
                    onChange={(e) => setNewSubName(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Overview Description"
                    value={newSubDesc}
                    onChange={(e) => setNewSubDesc(e.target.value)}
                    className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="number"
                      required
                      min={1}
                      max={6}
                      placeholder="Sem (1-6)"
                      value={newSubSem || ''}
                      onChange={(e) => setNewSubSem(Number(e.target.value))}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                    />
                    <input
                      type="text"
                      placeholder="Teacher Name"
                      value={newSubTeacher}
                      onChange={(e) => setNewSubTeacher(e.target.value)}
                      className="w-full px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 text-xs focus:outline-none"
                    />
                  </div>
                  <div className="flex space-x-2 pt-1">
                    <button
                      type="submit"
                      className="flex-1 py-1 text-[10px] font-bold bg-blue-600 text-white rounded hover:bg-blue-700 uppercase"
                    >
                      Save Subject
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowSubjectForm(false)}
                      className="px-2 py-1 text-[10px] font-bold border border-slate-200 dark:border-slate-800 text-slate-500 rounded hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}

              {/* Subject Options Selector */}
              <div className="space-y-1.5">
                {subjects.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSelectedSubjectId(s.id)}
                    className={`w-full text-left p-3 rounded-xl border text-xs font-semibold transition-all flex items-center justify-between ${
                      selectedSubjectId === s.id
                        ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-500/10'
                        : 'border-slate-200/60 dark:border-slate-800/60 hover:bg-slate-50 dark:hover:bg-slate-950/40 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <span>{s.name}</span>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-mono ${
                      selectedSubjectId === s.id
                        ? 'bg-blue-700 text-white'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                    }`}>
                      Sem {s.semester}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Helper guidelines */}
            <div className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-950/20 text-xs text-slate-500 dark:text-slate-400 space-y-2">
              <h4 className="font-bold flex items-center gap-1 text-slate-800 dark:text-slate-200">
                <Info className="w-3.5 h-3.5 text-blue-500" />
                Teacher Panel Instructions
              </h4>
              <p className="leading-relaxed">
                As an instructor, you can modify any practical code taught in the computer labs. Changes persist in local storage, allowing you to instantly view updates on the homepage and detail screens.
              </p>
            </div>
          </div>

          {/* Right Column: Practicals List & Control */}
          <div className="lg:col-span-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-6 pb-2 border-b border-slate-100 dark:border-slate-800">
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white font-heading">
                  {selectedSubject?.name || 'Selected Subject'}
                </h2>
                <p className="text-xs text-slate-400">
                  Manage programs, modify viva parameters, and code blocks
                </p>
              </div>

              <button
                onClick={startCreatePractical}
                className="flex items-center space-x-1 px-3 py-2 text-xs font-semibold rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-sm transition-all"
                id="btn-teacher-add-practical"
              >
                <Plus className="w-4 h-4" />
                <span>Add Practical Code</span>
              </button>
            </div>

            {/* List Of Practicals */}
            {currentSubjectPracticals.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-slate-200 dark:border-slate-850 rounded-2xl">
                <p className="text-sm text-slate-400">No programs have been uploaded for this subject yet.</p>
                <button
                  onClick={startCreatePractical}
                  className="mt-4 px-4 py-2 text-xs font-semibold text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-800 rounded-xl hover:bg-blue-50/30"
                >
                  Create Your First Practical
                </button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase tracking-wider">
                      <th className="py-3 px-4">No.</th>
                      <th className="py-3 px-4">Title</th>
                      <th className="py-3 px-4">Language</th>
                      <th className="py-3 px-4">Status</th>
                      <th className="py-3 px-4">Last Updated</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80 font-medium">
                    {currentSubjectPracticals.map((p) => (
                      <tr key={p.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-950/20 text-slate-700 dark:text-slate-300">
                        <td className="py-3 px-4 font-bold font-mono text-blue-600 dark:text-blue-400">P{p.number}</td>
                        <td className="py-3 px-4 font-semibold text-slate-900 dark:text-white">{p.title}</td>
                        <td className="py-3 px-4">
                          <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-850 font-mono text-[10px] border border-slate-200 dark:border-slate-800">
                            {p.language}
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          {p.isDraft ? (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400">Draft</span>
                          ) : (
                            <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-400">Published</span>
                          )}
                        </td>
                        <td className="py-3 px-4 text-slate-400 text-[11px]">{p.lastUpdated}</td>
                        <td className="py-3 px-4 text-right">
                          <div className="flex items-center justify-end space-x-2">
                            <button
                              onClick={() => startEditPractical(p)}
                              className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-blue-50 hover:text-blue-600 dark:hover:bg-blue-950/50 dark:hover:text-blue-400 text-slate-500 transition-colors"
                              title="Edit Program"
                              id={`teacher-edit-${p.id}`}
                            >
                              <Edit className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDelete(p.id)}
                              className="p-1.5 rounded bg-slate-100 dark:bg-slate-800 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/50 dark:hover:text-rose-400 text-slate-500 transition-colors"
                              title="Delete Program"
                              id={`teacher-delete-${p.id}`}
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
