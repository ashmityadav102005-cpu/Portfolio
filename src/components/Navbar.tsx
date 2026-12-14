/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, FileText, Mail, User, Code2, GraduationCap, Award, Terminal, Sun, Moon } from 'lucide-react';
import { Theme } from '../hooks/useTheme';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onPrintMode: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onPrintMode, theme, onToggleTheme }: NavbarProps) {
  const navItems = [
    { id: 'about', label: 'About', mobileLabel: 'About', icon: User },
    { id: 'skills', label: 'Skills', mobileLabel: 'DSA', icon: Code2 },
    { id: 'projects', label: 'Projects', mobileLabel: 'Projects', icon: Shield },
    { id: 'education', label: 'Education', mobileLabel: 'Acad', icon: GraduationCap },
    { id: 'certifications', label: 'Certifications', mobileLabel: 'Certs', icon: Award },
    { id: 'tryhackme', label: 'TryHackMe', mobileLabel: 'THM', icon: Terminal },
    { id: 'contact', label: 'Contact', mobileLabel: 'Mail', icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors duration-300 print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <button
          type="button"
          className="flex shrink-0 cursor-pointer items-center space-x-2.5 text-left transition-transform duration-200 hover:scale-[1.02] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm"
          onClick={() => setActiveTab('about')}
          aria-label="Go to About section"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-blue-600 text-white shadow-sm shadow-blue-500/10">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <span className="block text-sm font-bold tracking-tight text-slate-900 uppercase">
              Ashmit Yadav
            </span>
            <span className="block text-[10px] font-mono font-semibold tracking-wider text-blue-600 uppercase">
              B.Tech Cyber Security &amp; Dev
            </span>
          </div>
        </button>

        {/* Navigation Tabs - Desktop */}
        <nav aria-label="Primary navigation" className="hidden xl:flex items-center space-x-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                id={`nav-${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-1.5 px-2.5 py-2 rounded-sm text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex shrink-0 items-center space-x-2 sm:space-x-3">
          <button
            type="button"
            id="btn-theme-toggle"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Dark Mode — Switch to Light Mode' : 'Light Mode — Switch to Dark Mode'}
            className="relative flex h-8 w-8 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 cursor-pointer"
          >
            <Sun
              className={`h-4 w-4 text-amber-500 transition-all duration-300 ${
                theme === 'dark'
                  ? 'scale-0 -rotate-90 opacity-0 absolute'
                  : 'scale-100 rotate-0 opacity-100'
              }`}
            />
            <Moon
              className={`h-4 w-4 text-blue-400 transition-all duration-300 ${
                theme === 'dark'
                  ? 'scale-100 rotate-0 opacity-100'
                  : 'scale-0 rotate-90 opacity-0 absolute'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={onPrintMode}
            id="btn-print-mode"
            className="flex items-center space-x-1.5 rounded-sm border border-slate-200 bg-white px-3 sm:px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
          >
            <FileText className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline font-sans">Print Resume</span>
          </button>
          
          <a
            href="mailto:ashmityadav102005@gmail.com"
            id="btn-quick-hire"
            className="rounded-sm bg-slate-900 dark:bg-blue-600 px-3 sm:px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-slate-800 dark:hover:bg-blue-500 active:scale-[0.98] whitespace-nowrap"
          >
            Quick Hire
          </a>
        </div>
      </div>

      {/* Navigation Tablet & Mobile Tab Bar */}
      <nav
        aria-label="Responsive navigation"
        className="flex xl:hidden border-t border-slate-200 bg-white px-1 sm:px-4 py-1 justify-around overflow-x-auto"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              aria-current={isActive ? 'page' : undefined}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col sm:flex-row sm:space-x-1.5 items-center justify-center py-1.5 px-1 sm:px-2.5 rounded-sm text-[10px] sm:text-xs font-bold uppercase tracking-wide transition-all cursor-pointer shrink-0 ${
                isActive
                  ? 'text-blue-600 sm:bg-blue-50 sm:text-blue-700'
                  : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className={`h-4 w-4 mb-0.5 sm:mb-0 shrink-0 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              <span className="sm:hidden truncate max-w-[48px]">{item.mobileLabel}</span>
              <span className="hidden sm:inline whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </header>
  );
}
