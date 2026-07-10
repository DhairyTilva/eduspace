/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Laptop, Mail, MapPin, ExternalLink, ShieldAlert, GraduationCap } from 'lucide-react';

interface FooterProps {
  onNavigateHome: () => void;
  onNavigateSubjects: () => void;
}

export default function Footer({ onNavigateHome, onNavigateSubjects }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-colors duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          {/* Logo / Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold">
                <Laptop className="w-4 h-4" />
              </div>
              <span className="text-base font-bold font-heading text-slate-900 dark:text-white">
                EduSpace
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
              A distraction-free practical code repository curated for B.Sc. Information Technology students. Revise algorithms, copy clean code, and practice viva concepts.
            </p>
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <GraduationCap className="w-4 h-4 text-blue-500" />
              <span>Faculty of Professional Studies</span>
            </div>
          </div>

          {/* Departments Column */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              IT Course Modules
            </h3>
            <ul className="space-y-2 text-xs">
              <li className="text-slate-500 dark:text-slate-400">Semester 1: Procedural Programming</li>
              <li className="text-slate-500 dark:text-slate-400">Semester 2: Advanced Data Structures</li>
              <li className="text-slate-500 dark:text-slate-400">Semester 3: Relational DBMS & SQL</li>
              <li className="text-slate-500 dark:text-slate-400">Semester 4: Java & Advanced Web</li>
            </ul>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Quick Navigation
            </h3>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={onNavigateHome}
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Home Landing Page
                </button>
              </li>
              <li>
                <button
                  onClick={onNavigateSubjects}
                  className="text-slate-500 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Subject Curriculums
                </button>
              </li>
              <li>
                <span className="text-slate-500 dark:text-slate-400 cursor-not-allowed opacity-60 flex items-center gap-1">
                  Lab Manual PDFs <ExternalLink className="w-3 h-3" />
                </span>
              </li>
              <li>
                <span className="text-slate-500 dark:text-slate-400 cursor-not-allowed opacity-60 flex items-center gap-1">
                  Syllabus Blueprints <ExternalLink className="w-3 h-3" />
                </span>
              </li>
            </ul>
          </div>

          {/* Contact & Support Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4">
              Campus Contact
            </h3>
            <div className="flex items-start space-x-2 text-xs text-slate-500 dark:text-slate-400">
              <MapPin className="w-4 h-4 text-blue-500 shrink-0 mt-0.5" />
              <span>Shree Swaminarayan Vishvamangal Gurukul, Ahmedabad-Mehsana Highway, At & Post Saij, Taluka Kalol, District Gandhinagar, Gujarat - 382725</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
              <Mail className="w-4 h-4 text-blue-500 shrink-0" />
              <span className="truncate">dhairyswaminarayanuniversity@gmail.com</span>
            </div>
            <div className="pt-2 flex items-center space-x-2 text-[11px] text-slate-400">
              <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
              <span>Exam Prep Resource</span>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p className="text-slate-500 dark:text-slate-400 text-center sm:text-left">
            &copy; {new Date().getFullYear()} EduSpace. All rights reserved.
          </p>
          <div className="flex space-x-4 text-slate-400">
            <span className="cursor-not-allowed hover:text-slate-600 dark:hover:text-slate-300">Privacy Policy</span>
            <span>&bull;</span>
            <span className="cursor-not-allowed hover:text-slate-600 dark:hover:text-slate-300">Lab Guidelines</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
