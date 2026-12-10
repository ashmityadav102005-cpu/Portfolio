/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ShieldCheck, ShieldAlert, ScanFace, Lock, EyeOff, Users, Landmark } from 'lucide-react';

export type SecurityPreviewState = 'verified' | 'shoulder-surfing' | 'obstructed';

interface ProfileLockThumbnailProps {
  mode?: SecurityPreviewState;
  compact?: boolean;
}

export default function ProfileLockThumbnail({
  mode = 'shoulder-surfing',
  compact = true,
}: ProfileLockThumbnailProps) {
  const isProtected = mode !== 'verified';

  return (
    <div
      className={`relative overflow-hidden bg-[#0B1F3A] text-white select-none ${
        compact ? 'rounded-md border border-[#16335B]' : 'rounded-md border border-[#1E3A63]'
      }`}
      aria-label="ProfileLock AI facial authentication and banking shoulder surfing protection preview"
    >
      {/* Subtle architectural grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148,163,184,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />
      <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-blue-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-sky-400/10 blur-3xl" />

      {/* Top Application Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-[#08172C]/90 px-4 py-2.5">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-sm bg-blue-600/90 text-white shadow-sm">
            <Landmark className="h-3.5 w-3.5" />
          </div>
          <div className="leading-none">
            <span className="block text-[11px] font-bold tracking-wider text-white uppercase">
              ProfileLock Vault
            </span>
            <span className="block text-[9px] font-mono text-blue-200/75">
              AI Biometric &amp; Privacy Guard
            </span>
          </div>
        </div>

        <div
          className={`inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider ${
            isProtected
              ? 'border-amber-400/40 bg-amber-500/15 text-amber-200'
              : 'border-emerald-400/40 bg-emerald-500/15 text-emerald-200'
          }`}
        >
          {isProtected ? (
            <ShieldAlert className="h-3 w-3 shrink-0" />
          ) : (
            <ShieldCheck className="h-3 w-3 shrink-0" />
          )}
          <span>
            {mode === 'verified'
              ? 'Identity Verified'
              : mode === 'obstructed'
              ? 'Face Obstructed'
              : 'Privacy Shield Active'}
          </span>
        </div>
      </div>

      {/* Main Split Visual: Left AI Face Detection HUD | Right Banking Security Panel */}
      <div
        className={`relative z-10 grid gap-3.5 p-4 ${
          compact ? 'grid-cols-1 sm:grid-cols-12' : 'grid-cols-1 md:grid-cols-12 md:p-5'
        }`}
      >
        {/* Left: AI Facial Recognition & Multi-Face Detection Frame */}
        <div className="sm:col-span-5 flex flex-col justify-between rounded-sm border border-blue-400/25 bg-[#0F284A]/85 p-3">
          <div className="flex items-center justify-between text-[9px] font-mono uppercase tracking-wider text-blue-200/80">
            <span className="inline-flex items-center gap-1">
              <ScanFace className="h-3 w-3 text-blue-300" />
              <span>Vision Feed</span>
            </span>
            <span className="text-blue-300">OpenCV + MediaPipe</span>
          </div>

          {/* Vector Biometric Face Mesh & Bounding Box */}
          <div className="relative my-3 flex items-center justify-center py-2">
            <svg
              viewBox="0 0 180 120"
              className="h-28 w-full max-w-[200px]"
              role="img"
              aria-label="AI facial recognition and shoulder surfing bounding boxes"
            >
              {/* Primary Authorized Face Reticle */}
              <g>
                <path
                  d="M28 24 H42 M28 24 V38 M110 24 H96 M110 24 V38 M28 102 H42 M28 102 V88 M110 102 H96 M110 102 V88"
                  stroke={mode === 'obstructed' ? '#fbbf24' : '#38bdf8'}
                  strokeWidth="2.2"
                  fill="none"
                  strokeLinecap="square"
                />
                {/* Face Outline */}
                <ellipse
                  cx="69"
                  cy="62"
                  rx="24"
                  ry="30"
                  fill="rgba(56, 189, 248, 0.08)"
                  stroke={mode === 'obstructed' ? '#fbbf24' : '#7dd3fc'}
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                {/* Biometric Landmark Mesh Lines */}
                <polyline
                  points="57,54 69,48 81,54 78,68 69,78 60,68 57,54"
                  fill="none"
                  stroke="rgba(186, 230, 253, 0.6)"
                  strokeWidth="0.9"
                />
                <line
                  x1="57"
                  y1="54"
                  x2="81"
                  y2="54"
                  stroke="rgba(186, 230, 253, 0.45)"
                  strokeWidth="0.8"
                />
                <line
                  x1="69"
                  y1="48"
                  x2="69"
                  y2="78"
                  stroke="rgba(186, 230, 253, 0.45)"
                  strokeWidth="0.8"
                />
                {/* Landmark Nodes */}
                {[
                  [57, 54],
                  [81, 54],
                  [69, 48],
                  [69, 63],
                  [62, 74],
                  [76, 74],
                  [69, 78],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="1.9"
                    fill={mode === 'obstructed' ? '#fbbf24' : '#38bdf8'}
                  />
                ))}
                {mode === 'obstructed' && (
                  <rect
                    x="46"
                    y="55"
                    width="46"
                    height="18"
                    rx="2"
                    fill="rgba(251, 191, 36, 0.25)"
                    stroke="#fbbf24"
                    strokeWidth="1.2"
                  />
                )}
              </g>

              {/* Secondary Unauthorized Shoulder-Surfer Face Detection Box */}
              {mode === 'shoulder-surfing' && (
                <g>
                  <rect
                    x="120"
                    y="16"
                    width="46"
                    height="56"
                    rx="2"
                    fill="rgba(245, 158, 11, 0.14)"
                    stroke="#f59e0b"
                    strokeWidth="1.5"
                    strokeDasharray="4 2"
                  />
                  <circle cx="143" cy="36" r="10" fill="none" stroke="#fcd34d" strokeWidth="1.2" />
                  <path
                    d="M129 63 C131 52, 155 52, 157 63"
                    fill="none"
                    stroke="#fcd34d"
                    strokeWidth="1.2"
                  />
                  <rect x="120" y="75" width="46" height="14" rx="1.5" fill="#d97706" />
                  <text
                    x="143"
                    y="84.5"
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="7"
                    fontFamily="monospace"
                    fontWeight="bold"
                  >
                    ALERT: 2ND
                  </text>
                </g>
              )}
            </svg>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-2 text-[9px] font-mono">
            <span className="inline-flex items-center gap-1 text-slate-300">
              <Users className="h-3 w-3 text-blue-300" />
              <span>
                {mode === 'shoulder-surfing'
                  ? 'Faces: 2 Detected'
                  : mode === 'obstructed'
                  ? 'Face: Occluded'
                  : 'Faces: 1 Matched'}
              </span>
            </span>
            <span className={isProtected ? 'font-bold text-amber-300' : 'font-bold text-emerald-300'}>
              {mode === 'verified' ? '99.2% Auth' : 'Auto-Shield'}
            </span>
          </div>
        </div>

        {/* Right: Minimalist White Banking Dashboard with Automatic Privacy Blur */}
        <div className="sm:col-span-7 relative overflow-hidden rounded-sm border border-white/20 bg-white p-3.5 text-slate-900 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2">
            <div>
              <span className="block text-[9px] font-mono font-bold uppercase tracking-wider text-slate-400">
                Private Banking Dashboard
              </span>
              <span className="text-xs font-extrabold text-[#0B1F3A]">
                Savings Account Overview
              </span>
            </div>
            <span className="inline-flex items-center gap-1 rounded-sm bg-[#0B1F3A] px-2 py-0.5 text-[9px] font-mono font-bold text-white">
              <Lock className="h-2.5 w-2.5" />
              <span>AES / Session</span>
            </span>
          </div>

          {/* Sensitive Banking Fields (automatically blurred on threat) */}
          <div className="relative my-3 space-y-2.5">
            <div
              className={`space-y-2.5 transition-all duration-300 ${
                isProtected ? 'blur-[6px] opacity-65 select-none' : 'blur-0 opacity-100'
              }`}
            >
              <div className="rounded-sm border border-slate-200 bg-slate-50 p-2.5">
                <span className="block text-[9px] font-mono uppercase text-slate-400">
                  Available Balance
                </span>
                <span className="text-base font-mono font-black tracking-tight text-[#0B1F3A]">
                  INR 4,82,910.00
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-sm border border-slate-100 bg-slate-50/70 p-2">
                  <span className="block text-[8px] font-mono uppercase text-slate-400">
                    Account No.
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-800">
                    4910 8821 0942
                  </span>
                </div>
                <div className="rounded-sm border border-slate-100 bg-slate-50/70 p-2">
                  <span className="block text-[8px] font-mono uppercase text-slate-400">
                    Recent Transfer
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-700">
                    +INR 32,500
                  </span>
                </div>
              </div>
            </div>

            {/* Automatic Privacy Shield Overlay */}
            {isProtected && (
              <div className="absolute inset-0 flex flex-col items-center justify-center rounded-sm bg-[#0B1F3A]/85 px-3 py-2 text-center text-white backdrop-blur-[2px]">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm border border-blue-400/40 bg-blue-600/30 text-blue-200 mb-1.5">
                  <EyeOff className="h-4 w-4" />
                </div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-white">
                  {mode === 'obstructed'
                    ? 'Screen Locked: Face Obstructed'
                    : 'Shoulder Surfing Blocked'}
                </span>
                <span className="mt-0.5 text-[9px] text-blue-100/80 leading-tight max-w-[210px]">
                  Confidential banking data automatically blurred by ProfileLock Privacy Shield
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-2 text-[9px] font-mono text-slate-500">
            <span>SQLite Biometric Auth</span>
            <span className="font-bold text-[#0B1F3A]">
              {isProtected ? 'Shield: Engaged' : 'Shield: Standby'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
