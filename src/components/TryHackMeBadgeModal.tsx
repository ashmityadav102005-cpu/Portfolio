/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { TryHackMeBadge } from '../data/tryhackme';
import { X, Award, ExternalLink, CheckCircle2, Shield } from 'lucide-react';

interface TryHackMeBadgeModalProps {
  badge: TryHackMeBadge | null;
  profileUrl: string;
  onClose: () => void;
}

export default function TryHackMeBadgeModal({
  badge,
  profileUrl,
  onClose,
}: TryHackMeBadgeModalProps) {
  useEffect(() => {
    if (!badge) return;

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
  }, [badge, onClose]);

  return (
    <AnimatePresence>
      {badge && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="thm-badge-modal-title"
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

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg overflow-hidden rounded-sm border border-slate-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 bg-slate-900 px-5 py-4 text-white">
              <div className="min-w-0">
                <span className="inline-flex items-center gap-1.5 rounded-sm border border-rose-400/35 bg-rose-500/15 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-rose-200">
                  <Award className="h-3 w-3 shrink-0" />
                  <span>TryHackMe Earned Badge</span>
                </span>
                <h2
                  id="thm-badge-modal-title"
                  className="mt-2 text-lg font-extrabold tracking-tight text-white"
                >
                  {badge.name}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-slate-300">
                  {badge.achievementInfo}
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close badge preview"
                className="rounded-sm border border-slate-700 bg-slate-800 p-1.5 text-slate-200 transition hover:bg-slate-700 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Enlarged Original Badge Preview */}
            <div className="bg-[#F4F4F5] p-6">
              <div className="mx-auto flex flex-col items-center justify-center rounded-sm border border-slate-200 bg-white p-6 shadow-xs">
                <div className="preserve-light rounded-sm border border-slate-200 dark:border-slate-700 bg-white p-3 shadow-xs">
                  <img
                    src={badge.imageUrl}
                    alt={`${badge.name} TryHackMe badge`}
                    decoding="async"
                    className="h-36 w-36 object-contain drop-shadow-sm"
                  />
                </div>
                <span className="mt-4 inline-flex items-center gap-1.5 rounded-sm border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Unlocked · {badge.category}</span>
                </span>
              </div>

              <div className="mt-4 rounded-sm border border-slate-200 bg-white p-4">
                <p className="text-xs leading-relaxed text-slate-600">
                  {badge.description}
                </p>

                {badge.relatedRooms.length > 0 && (
                  <div className="mt-3 border-t border-slate-100 pt-3">
                    <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                      Related Completed Labs
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {badge.relatedRooms.map((roomName) => (
                        <span
                          key={roomName}
                          className="inline-flex items-center gap-1 rounded-sm border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700"
                        >
                          <Shield className="h-2.5 w-2.5 text-blue-600 shrink-0" />
                          <span>{roomName}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="flex flex-col gap-2 border-t border-slate-200 bg-white px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-sm bg-slate-900 dark:bg-blue-600 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>View on TryHackMe Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-sm border border-slate-200 bg-white px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-600 transition hover:bg-slate-50 hover:text-slate-900 cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
