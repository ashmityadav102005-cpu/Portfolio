/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FeaturedProjectDetails } from '../types';
import {
  X,
  Activity,
  Database,
  ShieldCheck,
  Brain,
  BarChart3,
  ClipboardList,
  CalendarCheck,
  FileBarChart2,
  CheckCircle2,
  AlertTriangle,
  Code2,
  Github,
  ExternalLink,
  Layers,
} from 'lucide-react';

interface HospitalReadmissionModalProps {
  project: FeaturedProjectDetails;
  thumbnailSrc: string;
  isOpen: boolean;
  onClose: () => void;
}

const featureIcons = [
  Database,
  ShieldCheck,
  CheckCircle2,
  Brain,
  Activity,
  BarChart3,
  ClipboardList,
  CalendarCheck,
  FileBarChart2,
];

export default function HospitalReadmissionModal({
  project,
  thumbnailSrc,
  isOpen,
  onClose,
}: HospitalReadmissionModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hospital-ai-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-md border border-slate-200 bg-white shadow-2xl"
          >
            {/* Top Navy Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[#173257] bg-[#0B1F3A] px-5 py-4 text-white sm:px-7 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-sm border border-blue-400/35 bg-blue-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-200">
                    Top Featured Project
                  </span>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    {project.fullCategory}
                  </span>
                </div>
                <h2
                  id="hospital-ai-modal-title"
                  className="mt-2 text-lg font-extrabold tracking-tight text-white sm:text-xl"
                >
                  {project.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Hospital Readmission AI project details"
                className="shrink-0 rounded-sm border border-white/15 bg-white/10 p-1.5 text-slate-200 transition hover:bg-white/20 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-5 py-6 space-y-8 sm:px-7 custom-scrollbar">
              {/* Visual Banner */}
              <section className="overflow-hidden rounded-md border border-slate-200 bg-[#0B1F3A] shadow-sm">
                <div className="relative aspect-[16/9] w-full overflow-hidden">
                  <img
                    src={thumbnailSrc}
                    alt="Hospital Readmission AI healthcare analytics and risk prediction illustration"
                    referrerPolicy="no-referrer"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-sm border border-white/15 bg-[#0B1F3A]/80 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-200 backdrop-blur-xs">
                      <Layers className="h-3 w-3 text-blue-400" />
                      <span>Automated ETL · FastAPI ML · Spring Boot · SQL Server</span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-sm border border-emerald-400/40 bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-emerald-200">
                        Low Risk
                      </span>
                      <span className="rounded-sm border border-amber-400/40 bg-amber-500/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-200">
                        Medium Risk
                      </span>
                      <span className="rounded-sm border border-rose-400/40 bg-rose-500/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-rose-200">
                        High Risk
                      </span>
                    </div>
                  </div>
                </div>
              </section>

              {/* Overview */}
              <section className="rounded-sm border border-slate-200 bg-slate-50/60 p-4 sm:p-5">
                <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {project.overview}
                </p>
              </section>

              {/* Problem Statement & Solution */}
              <section className="grid gap-4 md:grid-cols-2">
                <div className="rounded-sm border border-slate-200 bg-white p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-sm border border-amber-200 bg-amber-50 text-amber-700">
                      <AlertTriangle className="h-4 w-4" />
                    </div>
                    <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-800">
                      Problem Statement
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-sm border border-blue-200 bg-blue-50/40 p-4 sm:p-5">
                  <div className="flex items-center gap-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-sm border border-blue-200 bg-[#0B1F3A] text-white">
                      <ShieldCheck className="h-4 w-4" />
                    </div>
                    <h3 className="font-mono text-xs font-black uppercase tracking-widest text-[#0B1F3A]">
                      Solution Architecture
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {project.solution}
                  </p>
                </div>
              </section>

              {/* Key Features */}
              <section>
                <div className="flex items-center justify-between mb-3.5">
                  <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
                    Key Features
                  </h3>
                  <span className="font-mono text-[10px] font-bold uppercase text-blue-700">
                    {project.features.length} Core Capabilities
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {project.features.map((feature, idx) => {
                    const Icon = featureIcons[idx % featureIcons.length];
                    return (
                      <div
                        key={feature.title}
                        className="flex gap-3 rounded-sm border border-slate-200 bg-white p-3.5 transition hover:border-blue-300 hover:shadow-xs"
                      >
                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-sm border border-blue-100 bg-blue-50 text-[#0B1F3A]">
                          <Icon className="h-3.5 w-3.5" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs font-bold text-slate-900 leading-snug">
                            {feature.title}
                          </h4>
                          <p className="mt-1 text-[11px] leading-relaxed text-slate-500">
                            {feature.detail}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Technology Stack */}
              <section>
                <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-3.5">
                  Technology Stack
                </h3>
                <div className="grid gap-2.5 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
                  {project.techStack.map((tech) => (
                    <div
                      key={tech.name}
                      className="rounded-sm border border-slate-200 bg-slate-50/70 p-3 transition hover:border-[#0B1F3A]/40 hover:bg-white"
                    >
                      <div className="flex items-center gap-1.5">
                        <Code2 className="h-3.5 w-3.5 text-blue-700 shrink-0" />
                        <span className="text-xs font-bold text-slate-900">{tech.name}</span>
                      </div>
                      <span className="mt-1 block text-[10px] text-slate-500 leading-snug">
                        {tech.role}
                      </span>
                    </div>
                  ))}
                </div>
              </section>

              {/* System Workflow */}
              <section>
                <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-3.5">
                  End-to-End Platform Workflow
                </h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {project.workingProcess.map((stage) => (
                    <div
                      key={stage.step}
                      className="relative rounded-sm border border-slate-200 bg-white p-4"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-[#0B1F3A] font-mono text-[11px] font-bold text-white">
                          {stage.step}
                        </span>
                        <h4 className="text-xs font-bold text-slate-900 leading-snug">
                          {stage.title}
                        </h4>
                      </div>
                      <p className="mt-2 text-[11px] leading-relaxed text-slate-600">
                        {stage.description}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            {/* Modal Footer */}
            <div className="border-t border-slate-200 bg-slate-50 px-5 py-3.5 sm:px-7">
              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#0B1F3A] dark:bg-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition hover:bg-[#132E54] dark:hover:bg-blue-500"
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>View on GitHub</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-blue-200 bg-blue-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-blue-700 transition hover:bg-blue-100"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex items-center justify-center rounded-sm border border-slate-300 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:bg-slate-100 cursor-pointer"
                >
                  Close Details
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
