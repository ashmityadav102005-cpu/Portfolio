/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Shield, FileText, Mail, User, Code2, Briefcase, GraduationCap } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onPrintMode: () => void;
}

export default function Navbar({ activeTab, setActiveTab, onPrintMode }: NavbarProps) {
  const navItems = [
    { id: 'about', label: 'About & Background', icon: User },
    { id: 'skills', label: 'Technical Core (DSA)', icon: Code2 },
    { id: 'projects', label: 'Threat Scanner Project', icon: Shield },
    { id: 'education', label: 'Education & SGPA', icon: GraduationCap },
    { id: 'contact', label: 'Contact & Reference', icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-md transition-colors duration-300 print:hidden">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo Section */}
        <div 
          className="flex cursor-pointer items-center space-x-2.5 transition-transform duration-200 hover:scale-102"
          onClick={() => setActiveTab('about')}
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-sm bg-blue-600 text-white shadow-sm shadow-blue-500/10">
            <Shield className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold tracking-tight text-slate-900 uppercase">
              Ashmit Yadav
            </h1>
            <p className="text-[10px] font-mono font-semibold tracking-wider text-blue-600 uppercase">
              B.Tech Cyber Security & Dev
            </p>
          </div>
        </div>

        {/* Navigation Tabs - Desktop */}
        <nav className="hidden lg:flex space-x-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-wider transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 border-b-2 border-blue-600'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={onPrintMode}
            id="btn-print-mode"
            className="flex items-center space-x-1.5 rounded-sm border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition-all duration-200 hover:bg-slate-50 hover:text-slate-900"
          >
            <FileText className="h-3.5 w-3.5 text-slate-500" />
            <span className="hidden sm:inline font-sans">Print Resume</span>
          </button>
          
          <a
            href="mailto:ashmityadav102005@gmail.com"
            id="btn-quick-hire"
            className="rounded-sm bg-slate-900 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-slate-800 active:scale-98"
          >
            Quick Hire
          </a>
        </div>
      </div>

      {/* Navigation Mobile Tab Bar */}
      <div className="flex lg:hidden border-t border-slate-200 bg-white px-2 py-1 justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center py-1.5 px-3 rounded-sm text-[10px] font-bold uppercase tracking-wide transition-all ${
                isActive ? 'text-blue-600' : 'text-slate-500'
              }`}
            >
              <Icon className={`h-4.5 w-4.5 mb-0.5 ${isActive ? 'text-blue-600' : 'text-slate-400'}`} />
              <span className="truncate max-w-[65px]">{item.id === 'education' ? 'Acad' : item.id === 'projects' ? 'Project' : item.id === 'skills' ? 'DSA' : item.id === 'about' ? 'About' : 'Mail'}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
}
