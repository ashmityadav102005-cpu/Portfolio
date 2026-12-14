/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useState } from 'react';
import Navbar from './components/Navbar';
import AboutSection from './components/AboutSection';
import { useTheme } from './hooks/useTheme';
import { FileText, ArrowLeft, Printer, ShieldCheck, Sun, Moon } from 'lucide-react';

const SkillsSection = lazy(() => import('./components/SkillsSection'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const EducationSection = lazy(() => import('./components/EducationSection'));
const CertificationsSection = lazy(() => import('./components/CertificationsSection'));
const TryHackMeSection = lazy(() => import('./components/TryHackMeSection'));
const ContactSection = lazy(() => import('./components/ContactSection'));
const ResumeSection = lazy(() => import('./components/ResumeSection'));

function SectionLoader() {
  return (
    <div className="py-16 flex items-center justify-center" role="status" aria-label="Loading section">
      <div className="inline-flex items-center gap-2.5 rounded-sm border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs font-semibold text-slate-500 shadow-xs">
        <span className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
        <span>Loading module...</span>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('about');
  const [isPrintMode, setIsPrintMode] = useState<boolean>(false);
  const { theme, toggleTheme } = useTheme();

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const triggerPrint = () => {
    window.print();
  };

  if (isPrintMode) {
    return (
      <div className="min-h-screen bg-neutral-100 py-10 px-4 sm:px-6">
        {/* Style tag to handle clean printing of resume only */}
        <style dangerouslySetInnerHTML={{ __html: `
          @media print {
            body {
              background-color: white !important;
              color: black !important;
            }
            .print-hidden-element {
              display: none !important;
            }
            .print-page-break {
              page-break-after: always;
            }
          }
        `}} />

        {/* Action floating bar at the top - Hidden during actual print */}
        <div className="mx-auto max-w-[800px] mb-6 rounded-md border border-blue-200 bg-blue-50/90 p-4 shadow-md flex flex-col sm:flex-row items-center justify-between gap-3 backdrop-blur-md sticky top-4 z-50 print-hidden-element animate-section-enter">
          <div className="flex items-center space-x-2.5 text-blue-900">
            <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-blue-600 text-white shadow-sm">
              <FileText className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider">Recruiter Resume Print Preview</h3>
              <p className="text-[10px] text-blue-600 font-mono font-semibold">Outputs a single-page clean physical layout</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2.5 w-full sm:w-auto font-sans">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Dark Mode — Switch to Light Mode' : 'Light Mode — Switch to Dark Mode'}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 transition cursor-pointer"
            >
              {theme === 'dark' ? (
                <Moon className="h-3.5 w-3.5 text-blue-400" />
              ) : (
                <Sun className="h-3.5 w-3.5 text-amber-500" />
              )}
            </button>
            <button
              type="button"
              onClick={triggerPrint}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 rounded-sm bg-blue-600 px-3.5 py-1.5 text-xs font-bold text-white shadow hover:bg-blue-700 transition cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print Resume</span>
            </button>
            <button
              type="button"
              onClick={() => setIsPrintMode(false)}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center space-x-1.5 rounded-sm border border-slate-300 bg-white px-3.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50 transition cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span>Exit Preview</span>
            </button>
          </div>
        </div>

        {/* Clean resume paper page */}
        <main className="animate-section-enter">
          <Suspense fallback={<SectionLoader />}>
            <ResumeSection />
          </Suspense>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F4F4F5] flex flex-col text-slate-800">
      {/* Top Bar Banner / Recruiter Invitation */}
      <div className="bg-slate-900 dark:bg-[#080D1A] border-b border-slate-800 px-4 py-1.5 text-center text-[10px] text-white font-mono tracking-wide">
        <span className="text-blue-500 font-extrabold animate-pulse">● ACTIVE INQUIRIES OPEN</span>
        <span className="mx-2 text-slate-700">|</span>
        <span>Candidate: Ashmit Yadav</span>
        <span className="mx-2 text-slate-700">|</span>
        <span>Indore, Madhya Pradesh</span>
      </div>

      <Navbar 
        activeTab={activeTab} 
        setActiveTab={handleTabChange} 
        onPrintMode={() => setIsPrintMode(true)}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* Main Interactive Sandbox Canvas */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-4 mb-16">
        <div className="relative">
          <Suspense fallback={<SectionLoader />}>
            {activeTab === 'about' && (
              <div className="animate-section-enter">
                <AboutSection />
              </div>
            )}

            {activeTab === 'skills' && (
              <div className="animate-section-enter">
                <SkillsSection />
              </div>
            )}

            {activeTab === 'projects' && (
              <div className="animate-section-enter">
                <ProjectsSection />
              </div>
            )}

            {activeTab === 'education' && (
              <div className="animate-section-enter">
                <EducationSection />
              </div>
            )}

            {activeTab === 'certifications' && (
              <div className="animate-section-enter">
                <CertificationsSection />
              </div>
            )}

            {activeTab === 'tryhackme' && (
              <div className="animate-section-enter">
                <TryHackMeSection />
              </div>
            )}

            {activeTab === 'contact' && (
              <div className="animate-section-enter">
                <ContactSection />
              </div>
            )}
          </Suspense>
        </div>
      </main>

      {/* Humble Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 text-center text-[11px] text-slate-400 font-mono tracking-wider print:hidden">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <div className="flex items-center space-x-1.5 text-slate-500">
            <ShieldCheck className="h-4 w-4 text-blue-600 shrink-0" />
            <span>&copy; {new Date().getFullYear()} Ashmit Yadav Portfolio. Indian NCC Veteran.</span>
          </div>
          <div className="text-slate-400">
            <span>Affiliated with Acropolis Group (AITR)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

