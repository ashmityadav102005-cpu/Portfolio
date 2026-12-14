/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  certificateItems,
  CertificateCategory,
  CertificateItem,
} from '../data/certificates';
import CertificatePreviewModal from './CertificatePreviewModal';
import {
  Award,
  Trophy,
  Calendar,
  Building2,
  Eye,
  ExternalLink,
  FileText,
  ShieldCheck,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

type FilterOption = 'All' | CertificateCategory;

export default function CertificationsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [selectedCertificate, setSelectedCertificate] =
    useState<CertificateItem | null>(null);

  const counts = useMemo(() => {
    const certificationsCount = certificateItems.filter(
      (item) => item.category === 'Certification'
    ).length;
    const achievementsCount = certificateItems.filter(
      (item) => item.category === 'Achievement'
    ).length;
    return {
      all: certificateItems.length,
      certifications: certificationsCount,
      achievements: achievementsCount,
    };
  }, []);

  const filteredCertificates = useMemo(() => {
    if (activeFilter === 'All') return certificateItems;
    return certificateItems.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div id="certifications-achievements" className="space-y-8 py-6 font-sans scroll-mt-24">
      {/* Section Overview Header */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-sm border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
      >
        <div className="pointer-events-none absolute top-0 right-0 h-40 w-40 rounded-full bg-blue-500/5 blur-3xl" />

        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-blue-100 bg-blue-50 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-widest text-blue-700">
              <ShieldCheck className="h-3.5 w-3.5 text-blue-600" />
              <span>Verified Credentials</span>
            </span>

            <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 uppercase sm:text-3xl">
              Certifications &amp; Achievements
            </h1>

            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Industry-recognized cybersecurity certifications, practical job simulations, and national hackathon participation records. Select any credential to inspect the full certificate.
            </p>
          </div>

          {/* Summary Metrics */}
          <div className="grid grid-cols-3 gap-3 sm:min-w-[300px]">
            <div className="rounded-sm border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Total
              </span>
              <span className="mt-0.5 block font-mono text-xl font-black text-slate-900">
                {counts.all}
              </span>
            </div>
            <div className="rounded-sm border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Certs
              </span>
              <span className="mt-0.5 block font-mono text-xl font-black text-blue-700">
                {counts.certifications}
              </span>
            </div>
            <div className="rounded-sm border border-slate-200 bg-slate-50 px-3.5 py-2.5">
              <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Achievements
              </span>
              <span className="mt-0.5 block font-mono text-xl font-black text-slate-800">
                {counts.achievements}
              </span>
            </div>
          </div>
        </div>

        {/* Category Filter Controls */}
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-5">
          {(
            [
              { id: 'All', label: `All Credentials (${counts.all})` },
              {
                id: 'Certification',
                label: `Certifications (${counts.certifications})`,
              },
              {
                id: 'Achievement',
                label: `Achievements (${counts.achievements})`,
              },
            ] as const
          ).map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-sm border px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition cursor-pointer ${
                  isActive
                    ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* Responsive Certificate Cards Grid */}
      <section
        aria-label="Certificate gallery"
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {filteredCertificates.map((cert, index) => {
          const isPdf =
            cert.fileType === 'pdf' ||
            cert.fileUrl.toLowerCase().endsWith('.pdf');
          const previewImage = isPdf ? cert.thumbnailUrl : cert.fileUrl;

          return (
            <motion.article
              key={cert.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className="group flex flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-md"
            >
              {/* Certificate Preview Thumbnail */}
              <div
                onClick={() => setSelectedCertificate(cert)}
                role="button"
                tabIndex={0}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    setSelectedCertificate(cert);
                  }
                }}
                aria-label={`Preview ${cert.title}`}
                className="relative aspect-[16/11] w-full overflow-hidden border-b border-slate-200 bg-slate-100/80 p-2.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-600"
              >
                {previewImage ? (
                  <img
                    src={previewImage}
                    alt={`${cert.title} certificate issued by ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    className="preserve-light h-full w-full rounded-[2px] border border-slate-200/80 bg-white object-contain shadow-xs transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center rounded-[2px] border border-dashed border-slate-300 bg-white text-slate-500">
                    <FileText className="h-10 w-10 text-blue-600" />
                    <span className="mt-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-600">
                      PDF Certificate
                    </span>
                  </div>
                )}

                {/* Top-Left Category Badge */}
                <div className="pointer-events-none absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-1.5">
                  <span
                    className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider shadow-xs backdrop-blur-xs ${
                      cert.category === 'Certification'
                        ? 'border-blue-200 bg-white/95 text-blue-700 dark:border-blue-500/40 dark:bg-slate-900/90 dark:text-blue-300'
                        : 'border-slate-300 bg-slate-900/90 text-white dark:border-slate-700'
                    }`}
                  >
                    {cert.category === 'Certification' ? (
                      <Award className="h-3 w-3 shrink-0" />
                    ) : cert.progressPercent !== undefined ? (
                      <BookOpen className="h-3 w-3 shrink-0 text-emerald-400" />
                    ) : (
                      <Trophy className="h-3 w-3 shrink-0 text-amber-400" />
                    )}
                    <span>{cert.badgeLabel ?? cert.category}</span>
                  </span>

                  {cert.completionStatus && (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-emerald-500/40 bg-emerald-600 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-white shadow-xs">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      <span>{cert.completionStatus}</span>
                    </span>
                  )}
                </div>

                {/* Hover Overlay Hint */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/0 transition-colors duration-200 group-hover:bg-slate-900/20">
                  <span className="inline-flex translate-y-1 items-center gap-1.5 rounded-sm bg-slate-900/90 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white opacity-0 shadow-md transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
                    <Eye className="h-3.5 w-3.5 text-blue-400" />
                    <span>{cert.actionLabel ?? 'Inspect Certificate'}</span>
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="text-sm font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                      {cert.title}
                    </h2>
                    {cert.completionStatus && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-sm border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                        <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                        <span>{cert.completionStatus}</span>
                      </span>
                    )}
                  </div>

                  <div className="mt-2 space-y-1.5">
                    <div className="flex items-start gap-1.5 text-xs text-slate-600">
                      <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-600" />
                      <span className="font-semibold leading-snug">
                        {cert.issuer}
                        {cert.platform ? (
                          <span className="font-normal text-slate-400"> · {cert.platform}</span>
                        ) : null}
                      </span>
                    </div>

                    {cert.completionDate && (
                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-slate-500">
                        <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                        <span>Completed: {cert.completionDate}</span>
                      </div>
                    )}
                  </div>

                  {/* Course Completion Progress Highlight */}
                  {cert.progressPercent !== undefined && (
                    <div className="mt-3.5 rounded-sm border border-emerald-200/80 bg-emerald-50/50 p-2.5">
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span className="font-bold uppercase tracking-wider text-emerald-800">
                          {cert.progressPercent}% Course Completion
                        </span>
                        {cert.progressDetail && (
                          <span className="font-semibold text-emerald-700">
                            {cert.progressDetail}
                          </span>
                        )}
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-sm bg-emerald-100">
                        <div
                          className="h-full bg-emerald-600 transition-all duration-300"
                          style={{ width: `${cert.progressPercent}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Relevant Skills */}
                  {cert.skills.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cert.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-sm border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700 transition-colors group-hover:border-blue-100 group-hover:bg-blue-50/50"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Card Actions */}
                <div className="mt-5 flex items-center gap-2 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedCertificate(cert)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-sm bg-slate-900 dark:bg-blue-600 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition hover:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    <span>{cert.actionLabel ?? 'View Certificate'}</span>
                  </button>

                  <a
                    href={cert.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Open original proof in new tab"
                    aria-label={`Open original ${cert.title} in new tab`}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm border border-slate-200 bg-white text-slate-500 transition hover:border-blue-300 hover:bg-blue-50/50 hover:text-blue-700"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Preview Modal (Image & PDF Support) */}
      <CertificatePreviewModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
