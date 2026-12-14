/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { projects, profileLockProject, hospitalReadmissionProject } from '../data';
import ProfileLockThumbnail from './ProfileLockThumbnail';
import ProfileLockModal from './ProfileLockModal';
import HospitalReadmissionModal from './HospitalReadmissionModal';
import hospitalReadmissionThumb from '../assets/images/hospital_readmission_ai_thumb_1796897455803.jpg';
import { FileSearch, HardDrive, RefreshCw, Terminal, Check, Info, FileText, ArrowUpRight, Github, ExternalLink, Lock, Activity, Sparkles } from 'lucide-react';

interface MockFile {
  name: string;
  size: string;
  declaredExtension: string;
  actualMagicBytes: string;
  actualMagicText: string;
  hash: string;
  threatLevel: 'Safe' | 'Warning' | 'Critical';
  reason: string;
  logs: string[];
}

const mockFiles: MockFile[] = [
  {
    name: "official_resume.pdf",
    size: "142 KB",
    declaredExtension: ".pdf",
    actualMagicBytes: "25 50 44 46 2d 31 2e",
    actualMagicText: "%PDF-1.",
    hash: "a4f89d311e9a7fc8c3d3950ea719f9d0c3ebc99de0319baee2cf50239103de3d",
    threatLevel: "Safe",
    reason: "Magic Bytes verify perfectly against PDF specification. No known malware signature match.",
    logs: [
      `[LOAD] File loaded: "official_resume.pdf" [145408 bytes]`,
      `[HASH] SHA-256 calculation initiated...`,
      `[HASH] Completed. Signature: a4f89d311e9a7fc8c3d3950ea719f9d0c3ebc99de0319baee2cf50239103de3d`,
      `[INSPECT] Extracting Magic Bytes header (first 8 bytes)...`,
      `[INSPECT] Found Hex: "25 50 44 46 2d" -> ASCII: "%PDF-"`,
      `[VERIFY] Declared extension: ".pdf" matches actual file header definition. Integrity: 100%`,
      `[DB_QUERY] Cross-referencing SHA-256 against known CVE malware repositories...`,
      `[DB_QUERY] 0 threat signatures matched. Clean record.`,
      `[STATUS] File is VERIFIED SAFE.`
    ]
  },
  {
    name: "invoice_screenshot.png.exe",
    size: "2.1 MB",
    declaredExtension: ".png",
    actualMagicBytes: "4d 5a 90 00 03 00 00",
    actualMagicText: "MZ.......",
    hash: "7f4bcde99a038bf34ee3d2a7c8c889de3029efd123ee45ba9ce10de3e994bc2e",
    threatLevel: "Critical",
    reason: "Spoofing Detected! This file is disguised as a PNG image (.png.exe), but its underlying header starts with 'MZ' (Windows Executable). Executing this poses high risk.",
    logs: [
      `[LOAD] File loaded: "invoice_screenshot.png.exe" [2202000 bytes]`,
      `[HASH] SHA-256 calculation initiated...`,
      `[HASH] Completed. Signature: 7f4bcde99a038bf34ee3d2a7c8c889de3029efd123ee45ba9ce10de3e994bc2e`,
      `[INSPECT] Extracting Magic Bytes header (first 8 bytes)...`,
      `[INSPECT] Found Hex: "4d 5a 90" -> ASCII: "MZ" (PE Header / Executable Binary)`,
      `[CRITICAL] Spoofing integrity violation! Extension says ".png" but magic bytes declare Windows Executable ("MZ")!`,
      `[DB_QUERY] Searching signatures blacklist...`,
      `[DB_QUERY] Blacklist match: Possible remote access trojan (RAT) payload vector.`,
      `[STATUS] ALERT! EXECUTABLE DISGUISED AS IMAGE. BLOCK IMMEDIATELY.`
    ]
  },
  {
    name: "gta6_setup_beta.zip",
    size: "45.8 MB",
    declaredExtension: ".zip",
    actualMagicBytes: "50 4b 03 04 14 00 08",
    actualMagicText: "PK.......",
    hash: "e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    threatLevel: "Critical",
    reason: "Malware Signature Matched! Declared ZIP header is valid, but the SHA-256 signature matches a known malicious package on VirusTotal's critical threats database.",
    logs: [
      `[LOAD] File loaded: "gta6_setup_beta.zip" [48024500 bytes]`,
      `[HASH] SHA-256 calculation initiated...`,
      `[HASH] Completed. Signature: e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`,
      `[INSPECT] Extracting Magic Bytes header (first 8 bytes)...`,
      `[INSPECT] Found Hex: "50 4b 03 04" -> ASCII: "PK" (Standard Archive/ZIP header)`,
      `[VERIFY] Declared extension: ".zip" matches file header definition.`,
      `[DB_QUERY] Cross-referencing SHA-256 against known CVE malware repositories...`,
      `[DB_QUERY] MATCH FOUND: Trojan:Win32/Wacapew.C!ml (Malware signature database: 2026.07)`,
      `[STATUS] RISK DETECTED: KNOWN RANSOMWARE SIGNATURE MATCHED.`
    ]
  },
  {
    name: "financial_draft.xlsx",
    size: "1.2 MB",
    declaredExtension: ".xlsx",
    actualMagicBytes: "50 4b 03 04 14 00 06",
    actualMagicText: "PK.......",
    hash: "68cb79ad83bf9ce4d27bf9e023caee894e209edef4bcde40291e0bc39e0839de",
    threatLevel: "Warning",
    reason: "Macro Script Enabled. File uses ZIP-packaging structure correctly, but inspection of inner XML components detected an embedded VBA macro script trigger.",
    logs: [
      `[LOAD] File loaded: "financial_draft.xlsx" [1258200 bytes]`,
      `[HASH] SHA-256 calculation initiated...`,
      `[HASH] Completed. Signature: 68cb79ad83bf9ce4d27bf9e023caee894e209edef4bcde40291e0bc39e0839de`,
      `[INSPECT] Extracting Magic Bytes header (first 8 bytes)...`,
      `[INSPECT] Found Hex: "50 4b 03 04" -> ASCII: "PK" (Office Excel spreadsheets use ZIP format under OpenXML)`,
      `[VERIFY] Declared extension: ".xlsx" matches file header definition.`,
      `[DEEP_SCAN] Scanning archive contents for internal macros/VBA scripts...`,
      `[DEEP_SCAN] Warning: Found AutoOpen VBA module macro "Module1.bas" which starts on workbook load.`,
      `[STATUS] WARNING: VALID FORMAT BUT EMBEDDED MACROS POSE PHISHING RISKS.`
    ]
  }
];

export default function ProjectsSection() {
  const [selectedFile, setSelectedFile] = useState<MockFile>(mockFiles[0]);
  const [scanLogs, setScanLogs] = useState<string[]>([]);
  const [scanStatus, setScanStatus] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [threatScore, setThreatScore] = useState<number>(0);
  const [isHospitalModalOpen, setIsHospitalModalOpen] = useState<boolean>(false);
  const [isProfileLockOpen, setIsProfileLockOpen] = useState<boolean>(false);
  const [showGithubNotice, setShowGithubNotice] = useState<boolean>(false);
  const scanIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearScanInterval = () => {
    if (scanIntervalRef.current !== null) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearScanInterval();
  }, []);

  const startScan = (file: MockFile) => {
    clearScanInterval();
    setSelectedFile(file);
    setScanStatus('scanning');
    setScanLogs([`[INFO] Target loaded into sandbox buffer. Initiating byte audit...`]);
    
    let logIdx = 0;
    scanIntervalRef.current = setInterval(() => {
      if (logIdx < file.logs.length) {
        const nextLog = file.logs[logIdx];
        logIdx++;
        if (typeof nextLog === 'string') {
          setScanLogs(prev => [...prev, nextLog]);
        }
      } else {
        clearScanInterval();
        setScanStatus('done');
        // Define score based on threat levels
        if (file.threatLevel === 'Safe') setThreatScore(100);
        else if (file.threatLevel === 'Warning') setThreatScore(60);
        else setThreatScore(12);
      }
    }, 400);
  };

  const activeProj = projects[0];

  return (
    <div className="space-y-10 py-6 font-sans">

      {/* #1 Top Featured Project Card: Hospital Readmission AI */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        aria-label={hospitalReadmissionProject.seoTitle}
        className="group relative overflow-hidden rounded-md border-2 border-[#0B1F3A]/20 bg-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-600/45 hover:shadow-lg"
      >
        {/* Top Featured Accent Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#173257] bg-[#0B1F3A] px-5 py-2.5 text-white sm:px-6">
          <div className="flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5 text-blue-300 shrink-0" />
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-blue-200">
              Featured Project #01
            </span>
          </div>
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            {hospitalReadmissionProject.fullCategory}
          </span>
        </div>

        <div className="grid gap-6 p-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Healthcare AI Project Thumbnail */}
          <div className="lg:col-span-6">
            <div
              onClick={() => setIsHospitalModalOpen(true)}
              role="button"
              tabIndex={0}
              aria-label="Inspect Hospital Readmission AI project details"
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsHospitalModalOpen(true);
                }
              }}
              className="relative overflow-hidden rounded-md border border-slate-200 bg-[#0B1F3A] shadow-sm cursor-pointer transition-transform duration-300 group-hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2"
            >
              <div className="aspect-[16/9] w-full overflow-hidden">
                <img
                  src={hospitalReadmissionThumb}
                  alt="Hospital Readmission AI — Healthcare AI data processing and 30-day readmission risk prediction thumbnail"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-blue-400/35 bg-[#0B1F3A]/85 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-200 backdrop-blur-xs">
                  <Activity className="h-3 w-3 text-cyan-300 shrink-0" />
                  <span>30-Day Risk Classification</span>
                </span>
                <div className="flex items-center gap-1">
                  <span className="rounded-sm border border-emerald-400/40 bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-emerald-200 backdrop-blur-xs">
                    Low
                  </span>
                  <span className="rounded-sm border border-amber-400/40 bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-200 backdrop-blur-xs">
                    Med
                  </span>
                  <span className="rounded-sm border border-rose-400/40 bg-rose-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-rose-200 backdrop-blur-xs">
                    High
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Project Summary, Key Highlights & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-sm bg-blue-600 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  <Activity className="h-3 w-3 text-blue-100" />
                  <span>{hospitalReadmissionProject.cardCategory}</span>
                </span>
                <span className="rounded-sm border border-blue-100 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  Full-Stack ML &amp; ETL Platform
                </span>
              </div>

              <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A] sm:text-[26px]">
                {hospitalReadmissionProject.name}
              </h1>
              <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                Automated Hospital Data Processing &amp; 30-Day Readmission Risk Prediction
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 border-l-2 border-blue-600 pl-3.5">
                {hospitalReadmissionProject.shortDescription}
              </p>
            </div>

            {/* Key Capabilities Preview */}
            <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
              {hospitalReadmissionProject.features.slice(0, 6).map((feat) => (
                <div
                  key={feat.title}
                  className="flex items-start gap-1.5 text-xs text-slate-700"
                >
                  <Check className="h-3.5 w-3.5 mt-0.5 shrink-0 text-blue-600" />
                  <span className="leading-snug font-medium">{feat.title}</span>
                </div>
              ))}
            </div>

            {/* Technology Stack Badges */}
            <div>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {hospitalReadmissionProject.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-bold text-[#0B1F3A] transition-colors group-hover:border-blue-200 group-hover:bg-blue-50/40"
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Actions */}
            <div className="pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="btn-view-hospital-readmission-ai"
                  onClick={() => setIsHospitalModalOpen(true)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0B1F3A] dark:bg-blue-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-blue-700 dark:hover:bg-blue-500 active:scale-[0.99] cursor-pointer"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                <a
                  href={hospitalReadmissionProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 shadow-xs transition-all duration-200 hover:border-[#0B1F3A] hover:bg-slate-50"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </a>

                {hospitalReadmissionProject.liveDemoUrl && (
                  <a
                    href={hospitalReadmissionProject.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-blue-200 bg-blue-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-blue-700 transition-all duration-200 hover:bg-blue-100"
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.article>

      {/* Hospital Readmission AI Detailed Modal */}
      <HospitalReadmissionModal
        project={hospitalReadmissionProject}
        thumbnailSrc={hospitalReadmissionThumb}
        isOpen={isHospitalModalOpen}
        onClose={() => setIsHospitalModalOpen(false)}
      />

      {/* Featured Project Card: ProfileLock */}
      <motion.article
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        aria-label={profileLockProject.seoTitle}
        className="group rounded-md border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0B1F3A]/40 hover:shadow-md overflow-hidden"
      >
        <div className="grid gap-6 p-6 lg:grid-cols-12 lg:items-center lg:gap-8">
          {/* Project Thumbnail Preview */}
          <div className="lg:col-span-6">
            <div
              onClick={() => setIsProfileLockOpen(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setIsProfileLockOpen(true);
                }
              }}
              className="cursor-pointer transition-transform duration-300 group-hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 rounded-md"
            >
              <ProfileLockThumbnail mode="shoulder-surfing" compact={true} />
            </div>
          </div>

          {/* Project Summary & Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 rounded-sm bg-[#0B1F3A] px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white">
                  <Lock className="h-3 w-3 text-blue-300" />
                  <span>{profileLockProject.cardCategory}</span>
                </span>
                <span className="rounded-sm border border-blue-100 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-blue-700">
                  {profileLockProject.role}
                </span>
              </div>

              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-[#0B1F3A]">
                {profileLockProject.name}
              </h2>
              <p className="mt-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                AI-Powered Banking Security &amp; Shoulder Surfing Detection
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 border-l-2 border-[#0B1F3A] pl-3.5">
                {profileLockProject.shortDescription}
              </p>
            </div>

            {/* Technology Stack Badges */}
            <div>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
                {profileLockProject.techStack.map((tech) => (
                  <span
                    key={tech.name}
                    className="rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[10px] font-bold text-[#0B1F3A] transition-colors group-hover:border-blue-200 group-hover:bg-blue-50/40"
                  >
                    {tech.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Interactive Actions */}
            <div className="pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  id="btn-view-profilelock"
                  onClick={() => setIsProfileLockOpen(true)}
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0B1F3A] dark:bg-blue-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-all duration-200 hover:bg-[#14325B] dark:hover:bg-blue-500 active:scale-[0.99] cursor-pointer"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>

                {profileLockProject.githubUrl ? (
                  <a
                    href={profileLockProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-800 shadow-xs transition-all duration-200 hover:border-[#0B1F3A] hover:bg-slate-50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </a>
                ) : (
                  <button
                    type="button"
                    id="btn-github-profilelock"
                    onClick={() => setShowGithubNotice((prev) => !prev)}
                    className="inline-flex items-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-slate-700 shadow-xs transition-all duration-200 hover:border-[#0B1F3A] hover:text-[#0B1F3A] cursor-pointer"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span>GitHub (Configure Link)</span>
                  </button>
                )}
              </div>

              {showGithubNotice && !profileLockProject.githubUrl && (
                <div className="mt-3 flex items-start gap-2 rounded-sm border border-blue-200 bg-blue-50/80 px-3 py-2 text-[11px] text-blue-900">
                  <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-blue-700" />
                  <span>
                    Repository link placeholder — set{' '}
                    <code className="font-mono font-bold">profileLockProject.githubUrl</code> in{' '}
                    <code className="font-mono font-bold">src/data.ts</code> when ready.
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.article>

      {/* ProfileLock Detailed Presentation Modal */}
      <ProfileLockModal
        project={profileLockProject}
        isOpen={isProfileLockOpen}
        onClose={() => setIsProfileLockOpen(false)}
      />

      {/* Project Banner & Specs */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="rounded-sm bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 uppercase font-mono">
              B.Tech Cyber Security Project
            </span>
            <h2 className="mt-2 text-xl font-extrabold text-slate-900 leading-snug uppercase tracking-tight">
              {activeProj.title}
            </h2>
            <p className="text-xs text-slate-400 mt-0.5 font-bold uppercase tracking-wider">{activeProj.duration} | Lead Backend Architect</p>
          </div>
          
          <div className="flex flex-wrap gap-1.5 shrink-0">
            {activeProj.techStack.map((tech, i) => (
              <span key={i} className="rounded-sm bg-slate-100 border border-slate-200 px-2.5 py-1 text-[10px] font-mono font-bold text-slate-700">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-600 border-l-2 border-slate-200 pl-4">
          {activeProj.description}
        </p>

        {/* Highlights */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3 border-t border-slate-100 pt-5">
          {activeProj.highlights.map((highlight, i) => (
            <div key={i} className="rounded-sm bg-slate-50 border border-slate-100 p-3">
              <div className="flex h-5 w-5 items-center justify-center rounded-sm bg-blue-50 text-blue-600 border border-blue-100">
                <Check className="h-3.5 w-3.5" />
              </div>
              <p className="mt-2 text-xs font-semibold text-slate-800 leading-snug">
                {highlight}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* INTERACTIVE SCANNER UTILITY */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <div>
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
            Cyber Security Lab: Threat Scanner Simulator
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            This module replicates the core logic Ashmit developed in Python (using cryptographic SHA-256 validation and byte integrity checks). Pick a mock file to run through the threat scanner and check for spoofed file-extensions or malware.
          </p>
        </div>

        {/* Simulator Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* File Select Column */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              Select Test Payload
            </span>
            {mockFiles.map((f, i) => (
              <button
                key={i}
                onClick={() => {
                  clearScanInterval();
                  setSelectedFile(f);
                  setScanStatus('idle');
                  setScanLogs([]);
                  setThreatScore(0);
                }}
                className={`flex flex-col items-start p-3 text-left rounded-sm border transition ${
                  selectedFile.name === f.name
                    ? 'border-blue-600 bg-blue-50/50 text-slate-900 shadow-sm'
                    : 'border-slate-100 bg-slate-50/30 hover:bg-slate-50 text-slate-600'
                }`}
              >
                <div className="flex items-center space-x-2 w-full truncate">
                  <FileText className="h-4 w-4 shrink-0 text-slate-400" />
                  <span className="text-xs font-bold truncate">{f.name}</span>
                </div>
                <div className="mt-1 flex items-center justify-between w-full">
                  <span className="text-[9px] font-mono text-slate-400">{f.size}</span>
                  <span className={`text-[8px] font-bold px-1 rounded-sm uppercase font-mono border ${
                    f.threatLevel === 'Safe' ? 'bg-emerald-100 text-emerald-800 border-emerald-200' :
                    f.threatLevel === 'Warning' ? 'bg-amber-100 text-amber-800 border-amber-200' : 'bg-rose-100 text-rose-800 border-rose-200'
                  }`}>{f.threatLevel}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Sandbox Scanner Engine Column */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50 p-4">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
                  <HardDrive className="h-4 w-4 text-slate-400" />
                  <span>Sandbox File Details</span>
                </span>
                <span className="text-[10px] font-mono text-slate-400">Memory Isolated</span>
              </div>

              <div className="space-y-3.5 text-xs text-slate-600">
                <div className="grid grid-cols-3 py-1 border-b border-slate-100">
                  <span className="font-semibold">Filename:</span>
                  <span className="col-span-2 font-mono text-slate-800 font-bold break-all">{selectedFile.name}</span>
                </div>
                <div className="grid grid-cols-3 py-1 border-b border-slate-100">
                  <span className="font-semibold">Declared Ext:</span>
                  <span className="col-span-2 font-mono text-slate-800 font-bold">{selectedFile.declaredExtension}</span>
                </div>
                <div className="grid grid-cols-3 py-1 border-b border-slate-100">
                  <span className="font-semibold">Magic Bytes:</span>
                  <span className="col-span-2 font-mono text-blue-700 font-bold text-[11px] break-all">
                    {selectedFile.actualMagicBytes}
                  </span>
                </div>
                <div className="grid grid-cols-3 py-1 border-b border-slate-100">
                  <span className="font-semibold">ASCII Header:</span>
                  <span className="col-span-2 font-mono text-blue-700 font-bold text-[11px] break-all">
                    &ldquo;{selectedFile.actualMagicText}&rdquo;
                  </span>
                </div>
                <div className="grid grid-cols-3 py-1">
                  <span className="font-semibold">SHA-256 Hash:</span>
                  <span className="col-span-2 font-mono text-slate-400 break-all text-[10px] leading-tight">
                    {selectedFile.hash}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-200 pt-4">
              <button
                onClick={() => startScan(selectedFile)}
                disabled={scanStatus === 'scanning'}
                className="w-full flex items-center justify-center space-x-2 rounded-sm bg-blue-600 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
              >
                <RefreshCw className={`h-4 w-4 shrink-0 ${scanStatus === 'scanning' ? 'animate-spin' : ''}`} />
                <span>{scanStatus === 'scanning' ? 'Running Diagnostic Scan...' : 'Trigger Secure Scanner Engine'}</span>
              </button>
            </div>
          </div>

          {/* Diagnosis Reports Column */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-slate-950 rounded-sm p-4 text-white shadow-xl min-h-[350px] border border-slate-800">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
                <div className="flex items-center space-x-2">
                  <Terminal className="h-4 w-4 text-blue-400" />
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Scanner Engine Console Logs</span>
                </div>
                <span className="text-[8px] font-mono rounded-sm bg-rose-950/50 px-1.5 py-0.5 text-rose-400 border border-rose-900/30">kernel live</span>
              </div>

              {/* Logger Screen */}
              <div className="font-mono text-[10px] leading-relaxed space-y-1.5 text-slate-300 overflow-y-auto max-h-52 custom-scrollbar pr-1">
                {scanLogs.length === 0 ? (
                  <div className="text-slate-500 py-10 text-center">
                    <FileSearch className="h-8 w-8 mx-auto text-slate-700 animate-pulse mb-2" />
                    <p className="text-[11px] leading-normal font-sans text-slate-500">Load a payload file and hit trigger to audit byte arrays.</p>
                  </div>
                ) : (
                  scanLogs.map((log, idx) => (
                    <div key={idx} className={
                      log.startsWith('[LOAD]') ? 'text-blue-400 font-bold' :
                      log.startsWith('[CRITICAL]') || log.includes('ALERT!') || log.includes('RISK DETECTED') ? 'text-rose-400 font-bold' :
                      log.includes('[SUCCESS]') || log.includes('VERIFIED SAFE') ? 'text-emerald-400 font-semibold' :
                      log.includes('WARNING') || log.includes('Warning:') ? 'text-amber-400 font-semibold' : 'text-slate-300'
                    }>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Assessment dial report */}
            <div className="border-t border-slate-800 pt-3 mt-4">
              {scanStatus === 'done' ? (
                <div className="rounded-sm bg-slate-900 p-3 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="block text-[8px] font-mono uppercase text-slate-500">Diagnostic Verdict</span>
                      <span className={`text-xs font-bold leading-tight ${
                        selectedFile.threatLevel === 'Safe' ? 'text-emerald-400' :
                        selectedFile.threatLevel === 'Warning' ? 'text-amber-400' : 'text-rose-400'
                      }`}>
                        {selectedFile.threatLevel === 'Safe' ? 'VERIFIED SECURE' :
                         selectedFile.threatLevel === 'Warning' ? 'SECURITY ALERT' : 'CRITICAL MALICIOUS THREAT'}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="block text-[8px] font-mono uppercase text-slate-500">Safety Score</span>
                      <span className={`text-sm font-mono font-black ${
                        threatScore === 100 ? 'text-emerald-400' :
                        threatScore === 60 ? 'text-amber-400' : 'text-rose-400'
                      }`}>{threatScore}%</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-slate-400 leading-normal border-t border-slate-800 pt-2.5">
                    {selectedFile.reason}
                  </p>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-slate-400 rounded-sm bg-slate-900 p-3 text-[10px]">
                  <Info className="h-4 w-4 text-slate-600 shrink-0" />
                  <p>Upon scan completion, a complete security audit, cryptographic hash query report, and threat scores will display here.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
