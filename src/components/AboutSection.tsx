/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { basicInfo, contactInfo, softSkills, personalDetails, extracurriculars, growthAreas } from '../data';
import { Mail, Phone, MapPin, Linkedin, Github, Copy, Check, ShieldAlert, Award, Compass, Languages, Sparkles } from 'lucide-react';

export default function AboutSection() {
  const [copiedText, setCopiedText] = useState<'email' | 'phone' | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopy = async (text: string, type: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(type);
      if (copyTimerRef.current !== null) {
        clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = setTimeout(() => setCopiedText(null), 2000);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  return (
    <div className="space-y-10 py-6 font-sans">
      {/* Hero Header Section */}
      <motion.section 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-sm border border-slate-200 bg-white p-6 shadow-sm sm:p-10"
      >
        <div className="absolute top-0 right-0 h-48 w-48 rounded-full bg-blue-500/5 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-48 w-48 rounded-full bg-slate-500/5 blur-3xl" />

        <div className="flex flex-col gap-8 md:flex-row md:items-center">
          {/* Custom Avatar Badge - Professional Portrait with Geometric Balance Frame */}
          <div className="relative mx-auto shrink-0 md:mx-0 group select-none">
            {/* Background Offset Geometric Frame */}
            <div className="absolute -inset-2 border border-slate-200/60 translate-x-1.5 translate-y-1.5 transition-all duration-300 group-hover:translate-x-1 group-hover:translate-y-1" />
            <div className="absolute -inset-1 border border-blue-600/15 -translate-x-1 -translate-y-1 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0" />
            
            {/* Core Photo Frame */}
            <div className="relative h-40 w-40 border-2 border-slate-900 dark:border-slate-600 bg-white overflow-hidden shadow-sm transition-transform duration-300 group-hover:scale-[1.02]">
              {/* Subtle Tech Crosshairs */}
              <div className="absolute top-2 left-2 w-2.5 h-2.5 border-t border-l border-blue-500/50 z-20" />
              <div className="absolute top-2 right-2 w-2.5 h-2.5 border-t border-r border-blue-500/50 z-20" />
              <div className="absolute bottom-2 left-2 w-2.5 h-2.5 border-b border-l border-blue-500/50 z-20" />
              <div className="absolute bottom-2 right-2 w-2.5 h-2.5 border-b border-r border-blue-500/50 z-20" />
              
              {/* Concentric grid lines overlay */}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-500/0 via-blue-500/[0.02] to-blue-500/[0.08] pointer-events-none z-10" />
              <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none z-10" />

              <img
                src="https://github.com/ashmityadav102005-cpu.png"
                alt={basicInfo.fullName}
                decoding="async"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-500 filter contrast-[1.02] grayscale-[15%] group-hover:grayscale-0 group-hover:scale-105"
              />
            </div>

            {/* Corner status indicators */}
            <div className="absolute -top-3.5 left-2 bg-white px-1.5 py-0.5 text-[8px] font-mono font-bold text-slate-400 uppercase tracking-widest border border-slate-200 shadow-sm">
              SYS: OK
            </div>

            {/* Martial Arts Blue Belt Indicator */}
            <div className="absolute -bottom-2 -right-2 flex h-7 items-center justify-center rounded-sm bg-blue-600 px-2.5 text-[9px] font-bold tracking-widest text-white shadow-md border border-blue-500 uppercase transition-all duration-300 group-hover:bg-blue-700">
              BJJ Blue Belt
            </div>
          </div>

          <div className="flex-1 text-center md:text-left">
            <div className="inline-flex items-center space-x-1.5 rounded-sm bg-blue-50 border border-blue-100 px-3 py-1 text-[10px] font-bold text-blue-700 uppercase tracking-widest">
              <Sparkles className="h-3.5 w-3.5 animate-spin text-blue-600" />
              <span>Available for Full-Time Roles</span>
            </div>
            
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 uppercase sm:text-4xl">
              {basicInfo.fullName}
            </h1>
            
            <p className="mt-1 text-base font-semibold tracking-widest text-blue-600 uppercase">
              {basicInfo.careerTitle}
            </p>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
              Aspiring Cyber Security minded developer building durable software ecosystems. Armed with C++, Java, Python algorithms, NCC discipline, and martial arts resilience.
            </p>

            {/* Quick action buttons */}
            <div className="mt-6 flex flex-wrap justify-center gap-3 md:justify-start">
              <a
                href={`mailto:${contactInfo.email}`}
                className="inline-flex items-center space-x-2 rounded-sm bg-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
              >
                <Mail className="h-4 w-4" />
                <span>Contact Ashmit</span>
              </a>
              <a
                href={`https://${contactInfo.github}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 rounded-sm border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={`https://${contactInfo.linkedin}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 rounded-sm border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 shadow-sm transition hover:bg-slate-50"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
      </motion.section>

      {/* Grid: Objective and Quick Contacts */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Objective Panel */}
        <div className="md:col-span-2 rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
            Executive Summary
          </h2>
          <div className="mt-3 border-l-2 border-blue-600 pl-4">
            <p className="text-sm leading-relaxed text-slate-600">
              &ldquo;{basicInfo.objective}&rdquo;
            </p>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-5">
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Specialization
              </span>
              <span className="mt-0.5 block text-xs font-bold text-slate-800">
                Cyber Security & DSA
              </span>
            </div>
            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Affiliation
              </span>
              <span className="mt-0.5 block text-xs font-bold text-slate-800">
                Acropolis (AITR) Indore
              </span>
            </div>
          </div>
        </div>

        {/* Contact info cards */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
            Digital Presence
          </h2>
          <div className="mt-4 space-y-4">
            <div className="group flex items-center justify-between rounded-sm bg-slate-50 p-2.5 transition hover:bg-blue-50/50 border border-slate-100">
              <div className="flex items-center space-x-2.5 truncate">
                <Mail className="h-4 w-4 text-slate-400" />
                <span className="truncate font-mono text-xs text-slate-600">{contactInfo.email}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(contactInfo.email, 'email')}
                className="rounded p-1 hover:bg-slate-200 text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Copy Email"
                aria-label="Copy email address"
              >
                {copiedText === 'email' ? <Check className="h-3.5 w-3.5 text-blue-600" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="group flex items-center justify-between rounded-sm bg-slate-50 p-2.5 transition hover:bg-blue-50/50 border border-slate-100">
              <div className="flex items-center space-x-2.5">
                <Phone className="h-4 w-4 text-slate-400" />
                <span className="font-mono text-xs text-slate-600">{contactInfo.phone}</span>
              </div>
              <button
                type="button"
                onClick={() => handleCopy(contactInfo.phone, 'phone')}
                className="rounded p-1 hover:bg-slate-200 text-slate-400 hover:text-slate-600 cursor-pointer"
                title="Copy Phone"
                aria-label="Copy phone number"
              >
                {copiedText === 'phone' ? <Check className="h-3.5 w-3.5 text-blue-600" /> : <Copy className="h-3.5 w-3.5" />}
              </button>
            </div>

            <div className="flex items-start space-x-2.5 rounded-sm bg-slate-50 p-2.5 border border-slate-100">
              <MapPin className="h-4 w-4 shrink-0 text-slate-400 mt-0.5" />
              <p className="text-xs leading-relaxed text-slate-600 font-medium">
                Indore, MP, India
              </p>
            </div>
          </div>
          <div className="mt-4 text-center">
            <p className="text-[10px] font-mono text-slate-400">
              Click buttons to copy instant details
            </p>
          </div>
        </div>
      </div>

      {/* Disciplinary Highlights (Martial Arts & NCC) */}
      <section className="grid gap-6 sm:grid-cols-2">
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-blue-50 text-blue-600 border border-blue-100">
              <Award className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">{extracurriculars.bjj.title}</h3>
              <span className="inline-block rounded-sm bg-blue-100 px-2 py-0.5 text-[9px] font-bold text-blue-800 border border-blue-200 mt-0.5">
                {extracurriculars.bjj.rank}
              </span>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {extracurriculars.bjj.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5">
            <span className="rounded-sm bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">Pressure Control</span>
            <span className="rounded-sm bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">Daily Perseverance</span>
            <span className="rounded-sm bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">Tactical Strategy</span>
          </div>
        </div>

        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center space-x-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-sm bg-slate-100 text-slate-800 border border-slate-200">
              <Compass className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-900">{extracurriculars.ncc.title}</h3>
              <span className="inline-block rounded-sm bg-slate-200 px-2 py-0.5 text-[9px] font-bold text-slate-800 border border-slate-300 mt-0.5">
                Cadet Training Completed
              </span>
            </div>
          </div>
          <p className="mt-3 text-xs leading-relaxed text-slate-600">
            {extracurriculars.ncc.description}
          </p>
          <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3.5">
            <span className="rounded-sm bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">Leadership Ops</span>
            <span className="rounded-sm bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">Team Cohesion</span>
            <span className="rounded-sm bg-slate-50 border border-slate-100 px-2.5 py-0.5 text-[10px] font-semibold text-slate-600">Accountability</span>
          </div>
        </div>
      </section>

      {/* Grid: Soft Skills & Personal Growth (Areas of Improvement) */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Soft Skills Section */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
            Character Attributes
          </h2>
          <div className="mt-4 space-y-4">
            {softSkills.map((skill, idx) => (
              <div key={idx} className="flex gap-3">
                <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-blue-50 text-blue-600 border border-blue-100">
                  <Check className="h-3 w-3" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-800">{skill.name}</h4>
                  <p className="mt-0.5 text-xs text-slate-500 leading-relaxed">{skill.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actionable Self-Awareness */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-1">
              Active Growth & Self-Awareness
            </h2>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              Recruiter transparency: Core areas where Ashmit proactively pursues daily developmental efforts.
            </p>
            <div className="mt-4 space-y-4.5">
              {growthAreas.map((item, idx) => (
                <div key={idx} className="rounded-sm border border-slate-100 bg-slate-50/50 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{item.area}</span>
                    <span className="rounded-sm bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-800 border border-amber-200">
                      {item.status}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-slate-500 leading-relaxed">
                    <strong className="text-slate-700">Approach:</strong> {item.strategy}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-sm bg-slate-900 dark:bg-slate-950 dark:border dark:border-slate-800 p-4 text-white">
            <div className="flex items-start space-x-3">
              <ShieldAlert className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-blue-300">Cyber Security Philosophy</h4>
                <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
                  &ldquo;In security, discipline is not just a virtue, it is our core line of defense. The physical grit learned on the BJJ mat translates directly to digital vigilance.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Personal Dossier Row */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-3">
          Personal Dossier
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          <div className="rounded-sm bg-slate-50 border border-slate-100 p-3">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Date of Birth</span>
            <span className="mt-1 block text-xs font-bold text-slate-800">{personalDetails.dateOfBirth}</span>
          </div>
          <div className="rounded-sm bg-slate-50 border border-slate-100 p-3">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Nationality</span>
            <span className="mt-1 block text-xs font-bold text-slate-800">{personalDetails.nationality}</span>
          </div>
          <div className="rounded-sm bg-slate-50 border border-slate-100 p-3">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Languages Known</span>
            <div className="mt-1 flex items-center space-x-1">
              <Languages className="h-3 w-3 text-slate-400 shrink-0" />
              <span className="text-xs font-bold text-slate-800">{personalDetails.languages.join(', ')}</span>
            </div>
          </div>
          <div className="rounded-sm bg-slate-50 border border-slate-100 p-3">
            <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">Father's Name</span>
            <span className="mt-1 block text-xs font-bold text-slate-800">{personalDetails.fathersName}</span>
          </div>
        </div>
      </section>
    </div>
  );
}
