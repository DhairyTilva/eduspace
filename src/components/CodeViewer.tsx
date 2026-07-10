/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Copy, Check, Maximize2, Minimize2, Terminal } from 'lucide-react';

interface CodeViewerProps {
  code: string;
  language: string;
  theme: 'light' | 'dark';
}

export default function CodeViewer({ code, language, theme }: CodeViewerProps) {
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code', err);
    }
  };

  // Simple yet highly functional syntax highlighter for common programming terms
  const highlightCode = (rawCode: string, lang: string) => {
    const escaped = rawCode
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    const lowLang = lang.toLowerCase();

    // Keywords based on language family
    let keywords: string[] = [];
    let types: string[] = [];
    
    if (lowLang === 'c' || lowLang === 'c++' || lowLang === 'java') {
      keywords = ['include', 'define', 'if', 'else', 'for', 'while', 'do', 'return', 'switch', 'case', 'break', 'continue', 'class', 'public', 'private', 'protected', 'static', 'final', 'synchronized', 'volatile', 'import', 'package', 'new', 'try', 'catch', 'throw', 'throws'];
      types = ['int', 'double', 'float', 'char', 'void', 'long', 'short', 'signed', 'unsigned', 'bool', 'boolean', 'String', 'Thread', 'Runnable'];
    } else if (lowLang === 'python') {
      keywords = ['def', 'import', 'from', 'as', 'if', 'elif', 'else', 'for', 'while', 'in', 'is', 'not', 'and', 'or', 'return', 'try', 'except', 'finally', 'raise', 'with', 'lambda', 'class', 'pass', 'break', 'continue', 'global', 'nonlocal'];
      types = ['int', 'float', 'str', 'bool', 'list', 'dict', 'tuple', 'set', 'object', 'None', 'True', 'False'];
    } else if (lowLang === 'sql') {
      keywords = ['select', 'insert', 'update', 'delete', 'create', 'table', 'drop', 'alter', 'from', 'where', 'join', 'inner', 'left', 'right', 'full', 'outer', 'on', 'and', 'or', 'not', 'primary', 'key', 'foreign', 'references', 'null', 'coalesce', 'as', 'values', 'into', 'group', 'by', 'order', 'having'];
      types = ['int', 'varchar', 'char', 'text', 'double', 'float', 'decimal', 'boolean', 'date', 'timestamp'];
    } else if (lowLang === 'javascript' || lowLang === 'html' || lowLang === 'css' || lowLang === 'php') {
      keywords = ['function', 'const', 'let', 'var', 'if', 'else', 'for', 'while', 'do', 'return', 'switch', 'case', 'break', 'continue', 'class', 'export', 'import', 'default', 'extends', 'new', 'try', 'catch', 'php', 'echo'];
      types = ['string', 'number', 'boolean', 'any', 'void', 'null', 'undefined', 'object', 'array'];
    }

    // Convert keywords regex
    let highlighted = escaped;

    // Highlights Comments
    // Line comments: // or #
    highlighted = highlighted.replace(/(\/\/.*|#.*)/g, '<span class="text-slate-500 dark:text-slate-400 italic font-light">$1</span>');
    // Block comments: /* */
    highlighted = highlighted.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-slate-500 dark:text-slate-400 italic font-light">$1</span>');

    // Highlights Double Quoted Strings
    highlighted = highlighted.replace(/(".*?")/g, '<span class="text-emerald-600 dark:text-emerald-400 font-medium">$1</span>');
    // Highlights Single Quoted Strings
    highlighted = highlighted.replace(/('.*?')/g, '<span class="text-emerald-600 dark:text-emerald-400 font-medium">$1</span>');

    // Highlight Keywords
    if (keywords.length > 0) {
      const kwRegex = new RegExp(`\\b(${keywords.join('|')})\\b`, 'g');
      highlighted = highlighted.replace(kwRegex, '<span class="text-rose-600 dark:text-rose-400 font-semibold">$1</span>');
    }

    // Highlight Types
    if (types.length > 0) {
      const typeRegex = new RegExp(`\\b(${types.join('|')})\\b`, 'g');
      highlighted = highlighted.replace(typeRegex, '<span class="text-amber-600 dark:text-amber-400 font-medium">$1</span>');
    }

    // Highlight Numbers
    highlighted = highlighted.replace(/\b(\d+)\b/g, '<span class="text-blue-600 dark:text-sky-400">$1</span>');

    return highlighted;
  };

  const lines = code.split('\n');

  const ViewerContent = () => (
    <div className={`flex flex-col h-full rounded-xl border overflow-hidden ${
      theme === 'dark' 
        ? 'bg-slate-900 border-slate-800 text-slate-100' 
        : 'bg-slate-50 border-slate-200 text-slate-800'
    }`}>
      {/* Code Header Bar */}
      <div className={`flex items-center justify-between px-4 py-3 border-b select-none ${
        theme === 'dark' ? 'bg-slate-950/80 border-slate-800' : 'bg-white border-slate-200'
      }`}>
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-brand-blue" />
          <span className="text-xs font-mono font-medium opacity-80 uppercase tracking-wider">{language} Code</span>
        </div>
        <div className="flex items-center space-x-2">
          {/* Copy Button */}
          <button
            onClick={handleCopy}
            className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
              theme === 'dark'
                ? 'hover:bg-slate-800 text-slate-300 hover:text-white'
                : 'hover:bg-slate-100 text-slate-600 hover:text-slate-900'
            }`}
            title="Copy Code"
            id={`copy-code-${language}`}
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-500">Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy</span>
              </>
            )}
          </button>

          {/* Fullscreen Toggle */}
          <button
            onClick={() => setIsFullscreen(!isFullscreen)}
            className={`p-1.5 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-slate-800 text-slate-300' : 'hover:bg-slate-100 text-slate-600'
            }`}
            title={isFullscreen ? 'Exit Fullscreen' : 'View Fullscreen'}
            id={`fullscreen-toggle-${language}`}
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Code Display Area */}
      <div className="flex-1 overflow-auto font-mono text-sm leading-relaxed p-4" style={{ minHeight: '180px' }}>
        <table className="w-full border-collapse">
          <tbody>
            {lines.map((line, index) => (
              <tr key={index} className="hover:bg-slate-800/10 dark:hover:bg-slate-800/30">
                {/* Line Number */}
                <td className="w-10 pr-4 text-right select-none opacity-40 border-r border-slate-200/50 dark:border-slate-800/50 align-top text-xs pt-0.5">
                  {index + 1}
                </td>
                {/* Highlighted Code */}
                <td className="pl-4 whitespace-pre text-left align-top">
                  <span dangerouslySetInnerHTML={{ __html: highlightCode(line, language) }} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  if (isFullscreen) {
    return (
      <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 md:p-8 animate-fade-in">
        <div className="w-full max-w-6xl h-[85vh] shadow-2xl relative">
          <ViewerContent />
        </div>
      </div>
    );
  }

  return <ViewerContent />;
}
