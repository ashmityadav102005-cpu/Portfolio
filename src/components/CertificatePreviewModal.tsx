/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CertificateItem } from '../data/certificates';
import {
  X,
  ExternalLink,
  Calendar,
  Building2,
  Award,
  Trophy,
  FileText,
  ShieldCheck,
  ZoomIn,
  ZoomOut,
  Hash,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

interface CertificatePreviewModalProps {
  certificate: CertificateItem | null;
  onClose: () => void;
}

export default function CertificatePreviewModal({
  certificate,
  onClose,
}: CertificatePreviewModalProps) {
  const [isZoomed, setIsZoomed] = useState(false);

  useEffect(() => {
    if (!certificate) return;
    setIsZoomed(false);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [certificate, onClose]);

  const isPdf =
    certificate?.fileType === 'pdf' ||
    certificate?.fileUrl.toLowerCase().endsWith('.pdf');

  return (
    <AnimatePresence>
      {certificate && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-950/75 backdrop-blur-xs"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-900 px-5 py-4 text-white sm:px-6">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-sm border px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                      certificate.category === 'Certification'
                        ? 'border-blue-400/40 bg-blue-500/20 text-blue-200'
                        : 'border-amber-400/40 bg-amber-500/20 text-amber-200'
                    }`}
                  >
                    {certificate.category === 'Certification' ? (
                      <Award className="h-3 w-3 shrink-0" />
                    ) : certificate.progressPercent !== undefined ? (
                      <BookOpen className="h-3 w-3 shrink-0" />
                    ) : (
                      <Trophy className="h-3 w-3 shrink-0" />
                    )}
                    <span>{certificate.badgeLabel ?? certificate.category}</span>
                  </span>
                  {certificate.completionStatus && (
                    <span className="inline-flex items-center gap-1 rounded-sm border border-emerald-400/40 bg-emerald-500/20 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-200">
                      <CheckCircle2 className="h-3 w-3 shrink-0" />
                      <span>{certificate.completionStatus}</span>
                    </span>
                  )}
                  <span className="rounded-sm border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                    {isPdf ? 'PDF Document' : 'Image Preview'}
                  </span>
                </div>

                <h2
                  id="certificate-modal-title"
                  className="mt-2 text-base font-extrabold tracking-tight text-white sm:text-lg"
                >
                  {certificate.title}
                </h2>
                <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                    <span>
                      {certificate.issuer}
                      {certificate.platform ? ` · Platform: ${certificate.platform}` : ''}
                    </span>
                  </span>
                  {certificate.completionDate && (
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                      <Calendar className="h-3.5 w-3.5 text-blue-400 shrink-0" />
                      <span>{certificate.completionDate}</span>
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {!isPdf && (
                  <button
                    type="button"
                    onClick={() => setIsZoomed((prev) => !prev)}
                    aria-label={isZoomed ? 'Fit certificate to view' : 'Zoom in certificate'}
                    title={isZoomed ? 'Fit to view' : 'Zoom in'}
                    className="rounded-sm border border-slate-700 bg-slate-800 p-1.5 text-slate-200 transition hover:bg-slate-700 hover:text-white cursor-pointer"
                  >
                    {isZoomed ? (
                      <ZoomOut className="h-4 w-4" />
                    ) : (
                      <ZoomIn className="h-4 w-4" />
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close certificate preview"
                  className="rounded-sm border border-slate-700 bg-slate-800 p-1.5 text-slate-200 transition hover:bg-slate-700 hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Certificate Viewer Area */}
            <div className="flex-1 overflow-auto bg-[#F4F4F5] p-4 sm:p-6 custom-scrollbar">
              {isPdf ? (
                <div className="mx-auto w-full overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm">
                  <iframe
                    src={`${certificate.fileUrl}#view=FitH`}
                    title={`${certificate.title} PDF Preview`}
                    className="h-[58vh] min-h-[360px] w-full bg-white"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
                      <FileText className="h-3.5 w-3.5 text-blue-600" />
                      <span>Having trouble viewing the embedded PDF?</span>
                    </span>
                    <a
                      href={certificate.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-700 hover:underline"
                    >
                      <span>Open PDF directly</span>
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <div
                    className={`rounded-sm border border-slate-200 bg-white p-2 shadow-md transition-all duration-200 ${
                      isZoomed ? 'w-full max-w-none' : 'max-w-3xl w-full'
                    }`}
                  >
                    <img
                      src={certificate.fileUrl}
                      alt={`${certificate.title} — ${certificate.issuer}`}
                      decoding="async"
                      onClick={() => setIsZoomed((prev) => !prev)}
                      className={`mx-auto block w-full rounded-[2px] object-contain ${
                        isZoomed
                          ? 'max-h-none cursor-zoom-out'
                          : 'max-h-[58vh] cursor-zoom-in'
                      }`}
                    />
                  </div>
                </div>
              )}

              {/* Details & Skills Strip */}
              <div className="mx-auto mt-5 max-w-3xl rounded-sm border border-slate-200 bg-white p-4 shadow-xs">
                {certificate.summary && (
                  <p className="text-xs leading-relaxed text-slate-600 border-l-2 border-blue-600 pl-3">
                    {certificate.summary}
                  </p>
                )}

                {(certificate.validUntil ||
                  certificate.credentialId ||
                  certificate.progressPercent !== undefined) && (
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2 border-t border-slate-100 pt-3 font-mono text-[11px] text-slate-600">
                    {certificate.progressPercent !== undefined && (
                      <span className="inline-flex items-center gap-1.5">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                        <span>
                          <strong className="text-emerald-700">
                            {certificate.progressPercent}% Course Completion
                          </strong>
                          {certificate.progressDetail ? ` (${certificate.progressDetail})` : ''}
                        </span>
                      </span>
                    )}
                    {certificate.validUntil && (
                      <span className="inline-flex items-center gap-1.5">
                        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                        <span>
                          Valid until:{' '}
                          <strong className="text-slate-800">{certificate.validUntil}</strong>
                        </span>
                      </span>
                    )}
                    {certificate.credentialId && (
                      <span className="inline-flex items-center gap-1.5">
                        <Hash className="h-3.5 w-3.5 text-blue-600" />
                        <span>
                          Validation ID:{' '}
                          <strong className="text-slate-800">{certificate.credentialId}</strong>
                        </span>
                      </span>
                    )}
                  </div>
                )}

                {certificate.skills.length > 0 && (
                  <div className="mt-3 border-t border-slate-100 pt-3">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                      Relevant Skills
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {certificate.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-sm border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-col gap-2.5 border-t border-slate-200 bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={certificate.fileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-sm bg-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-700"
                >
                  <span>Open Original in New Tab</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                {certificate.verificationUrl && (
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-sm border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:border-blue-300 hover:bg-blue-50/40 hover:text-blue-700"
                  >
                    <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                    <span>Verify Authenticity</span>
                    <ExternalLink className="h-3 w-3 text-slate-400" />
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-sm border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
