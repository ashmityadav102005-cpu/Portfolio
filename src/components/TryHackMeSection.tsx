/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  tryHackMeProfile,
  tryHackMeRooms,
  tryHackMeBadges,
  TryHackMeCategory,
  TryHackMeBadge,
} from '../data/tryhackme';
import TryHackMeBadgeModal from './TryHackMeBadgeModal';
import {
  Terminal,
  ExternalLink,
  CheckCircle2,
  Award,
  Shield,
  Clock,
  Layers,
  Eye,
  MapPin,
  Calendar,
  Activity,
  Network,
  Globe,
  Cpu,
  Search,
  Radio,
} from 'lucide-react';

type RoomFilter = 'All' | TryHackMeCategory;

const categoryIcons: Record<TryHackMeCategory, React.ComponentType<{ className?: string }>> = {
  Networking: Network,
  'Web Security': Globe,
  'Cybersecurity Fundamentals': Shield,
  'Security Operations': Radio,
  Linux: Terminal,
  'Digital Forensics': Search,
};

function TryHackMeLogoMark() {
  return (
    <svg
      viewBox="0 0 64 44"
      className="h-8 w-11 shrink-0"
      role="img"
      aria-label="TryHackMe logo"
    >
      {/* Signature TryHackMe Cloud Emblem */}
      <path
        d="M17.5 39h30.2c6.8 0 12.3-5.3 12.3-11.8 0-5.8-4.3-10.6-10-11.6C48.3 8.1 41.6 3 33.6 3c-8.3 0-15.2 6-16.5 13.9C10.9 17.6 6 22.7 6 29c0 5.5 5.1 10 11.5 10z"
        fill="#C11111"
      />
      <path
        d="M20.5 33.5c-4.1 0-7.5-3.1-7.5-7 0-3.5 2.7-6.4 6.2-6.9l2.4-.3.4-2.4C23 11.4 27.8 7.5 33.6 7.5c5.8 0 10.7 3.9 11.8 9.5l.5 2.4 2.4.4c3.6.6 6.2 3.6 6.2 7.2 0 3.7-3.1 6.5-7 6.5H20.5z"
        fill="#1E293B"
      />
      {/* Terminal prompt chevron inside cloud */}
      <path
        d="M24.5 20.5l5 4.2-5 4.2"
        fill="none"
        stroke="#F8FAFC"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="32.5"
        y1="28.8"
        x2="41"
        y2="28.8"
        stroke="#88CC14"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function TryHackMeSection() {
  const [selectedCategory, setSelectedCategory] = useState<RoomFilter>('All');
  const [selectedBadge, setSelectedBadge] = useState<TryHackMeBadge | null>(null);

  // Derive ONLY categories that actually exist among completed rooms
  const availableCategories = useMemo(() => {
    const counts = new Map<TryHackMeCategory, number>();
    for (const room of tryHackMeRooms) {
      counts.set(room.category, (counts.get(room.category) ?? 0) + 1);
    }
    return Array.from(counts.entries()).map(([category, count]) => ({
      category,
      count,
    }));
  }, []);

  const filteredRooms = useMemo(() => {
    if (selectedCategory === 'All') return tryHackMeRooms;
    return tryHackMeRooms.filter((room) => room.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <div id="tryhackme-experience" className="space-y-8 py-6 font-sans scroll-mt-24">
      {/* 1. TRYHACKME PROFILE HEADER & OVERVIEW CARD */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative overflow-hidden rounded-sm border border-slate-200 bg-white shadow-sm"
      >
        {/* Top Cybersecurity Dark Banner */}
        <div className="relative overflow-hidden border-b border-slate-800 bg-slate-900 px-6 py-6 text-white sm:px-8">
          <div
            className="pointer-events-none absolute inset-0 opacity-15"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.25) 1px, transparent 1px)',
              backgroundSize: '22px 22px',
            }}
          />
          <div className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-rose-600/20 blur-3xl" />

          <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-sm border border-slate-700 bg-slate-950/90 shadow-md">
                <TryHackMeLogoMark />
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-sm border border-rose-500/40 bg-rose-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-rose-200">
                    <Terminal className="h-3 w-3 shrink-0" />
                    <span>Hands-on Lab Practice &amp; Practical Experience</span>
                  </span>
                  <span className="rounded-sm border border-slate-700 bg-slate-800 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    {tryHackMeProfile.ranking} · {tryHackMeProfile.highestLeague} League
                  </span>
                </div>

                <h1 className="mt-2.5 text-2xl font-extrabold tracking-tight text-white uppercase sm:text-3xl">
                  TryHackMe – Hands-on Cybersecurity Experience
                </h1>

                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-slate-300">
                  <span>
                    Username:{' '}
                    <strong className="text-white">@{tryHackMeProfile.username}</strong>
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-blue-400" />
                    <span>Joined {tryHackMeProfile.joinedDate}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-blue-400" />
                    <span>{tryHackMeProfile.location}</span>
                  </span>
                </div>
              </div>
            </div>

            <div className="shrink-0">
              <a
                href={tryHackMeProfile.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-sm bg-blue-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition hover:bg-blue-500 sm:w-auto"
              >
                <span>View TryHackMe Profile</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Profile Body: Bio & Verified Stats */}
        <div className="p-6 sm:px-8">
          <p className="max-w-3xl border-l-2 border-blue-600 pl-3.5 text-sm leading-relaxed text-slate-600">
            {tryHackMeProfile.bio}
          </p>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4">
            <div className="rounded-sm border border-slate-200 bg-slate-50 p-3.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Completed Rooms
              </span>
              <span className="mt-1 block font-mono text-2xl font-black text-slate-900">
                {tryHackMeProfile.totalCompletedRooms}
              </span>
              <span className="mt-0.5 block text-[10px] text-slate-500">
                Practical lab modules
              </span>
            </div>

            <div className="rounded-sm border border-slate-200 bg-slate-50 p-3.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Earned Badges
              </span>
              <span className="mt-1 block font-mono text-2xl font-black text-blue-700">
                {tryHackMeProfile.totalEarnedBadges}
              </span>
              <span className="mt-0.5 block text-[10px] text-slate-500">
                Verified skill milestones
              </span>
            </div>

            <div className="rounded-sm border border-slate-200 bg-slate-50 p-3.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Global Ranking
              </span>
              <span className="mt-1 block font-mono text-2xl font-black text-emerald-700">
                {tryHackMeProfile.ranking}
              </span>
              <span className="mt-0.5 block text-[10px] text-slate-500">
                {tryHackMeProfile.highestLeague} highest league
              </span>
            </div>

            <div className="rounded-sm border border-slate-200 bg-slate-50 p-3.5">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Lab Activity
              </span>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-mono text-2xl font-black text-slate-900">
                  {tryHackMeProfile.yearlyEvents}
                </span>
                <Activity className="h-4 w-4 text-blue-600" />
              </div>
              <span className="mt-0.5 block text-[10px] text-slate-500">
                Events in the last year
              </span>
            </div>
          </div>

          {/* Completed Learning Paths (rendered automatically when paths are added) */}
          {tryHackMeProfile.completedLearningPaths.length > 0 && (
            <div className="mt-5 border-t border-slate-100 pt-4">
              <span className="block font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                Completed Learning Paths
              </span>
              <div className="flex flex-wrap gap-2">
                {tryHackMeProfile.completedLearningPaths.map((path) => (
                  <span
                    key={path}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-emerald-200 bg-emerald-50 px-2.5 py-1 font-mono text-xs font-bold text-emerald-800"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
                    <span>{path}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.section>

      {/* 2. EARNED BADGES GALLERY (SEPARATE SECTION) */}
      <section
        aria-label="Earned TryHackMe badges"
        className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-slate-400">
              Practical Skill Milestones
            </span>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 uppercase">
              Earned TryHackMe Badges
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Original badges unlocked through hands-on TryHackMe labs. Click any badge for a larger preview and related rooms.
            </p>
          </div>
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-blue-700">
            {tryHackMeBadges.length} Unlocked Badges
          </span>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tryHackMeBadges.map((badge, index) => (
            <motion.button
              key={badge.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: index * 0.06 }}
              onClick={() => setSelectedBadge(badge)}
              className="group flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50/50 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:bg-white hover:shadow-md cursor-pointer focus:outline-none focus:ring-2 focus:ring-blue-600"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="preserve-light flex h-20 w-20 shrink-0 items-center justify-center rounded-sm border border-slate-200 dark:border-slate-700 bg-white p-2 shadow-xs transition-transform duration-200 group-hover:scale-105">
                    <img
                      src={badge.imageUrl}
                      alt={`${badge.name} TryHackMe badge`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="inline-flex items-center gap-1 rounded-sm border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                      <Award className="h-3 w-3 shrink-0" />
                      <span>{badge.category}</span>
                    </span>
                    <h3 className="mt-1.5 text-sm font-extrabold text-slate-900 group-hover:text-blue-700">
                      {badge.name}
                    </h3>
                    <span className="mt-0.5 block font-mono text-[10px] text-slate-400">
                      {badge.achievementInfo}
                    </span>
                  </div>
                </div>

                <p className="mt-3.5 text-xs leading-relaxed text-slate-600">
                  {badge.description}
                </p>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200/70 pt-3 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-blue-700">
                <span>Preview Badge Details</span>
                <Eye className="h-3.5 w-3.5" />
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      {/* 3. COMPLETED ROOMS SECTION */}
      <section
        aria-label="Completed TryHackMe rooms"
        className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm sm:p-7"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <span className="font-mono text-[10px] font-black uppercase tracking-widest text-slate-400">
              Hands-on Lab Record
            </span>
            <h2 className="mt-1 text-lg font-extrabold tracking-tight text-slate-900 uppercase">
              Completed TryHackMe Rooms
            </h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Practical cybersecurity labs completed across networking, web security, Linux, security operations, digital forensics, and core security fundamentals.
            </p>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded-sm border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700">
            <Layers className="h-3.5 w-3.5 text-blue-600" />
            <span>
              Showing {filteredRooms.length} of {tryHackMeRooms.length} Lab Topics ({tryHackMeProfile.totalCompletedRooms} Rooms)
            </span>
          </span>
        </div>

        {/* Category Filters (ONLY categories present in completed rooms) */}
        <div className="mt-5 flex flex-wrap gap-2 border-y border-slate-100 py-4">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition cursor-pointer ${
              selectedCategory === 'All'
                ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
            }`}
          >
            All ({tryHackMeRooms.length})
          </button>

          {availableCategories.map(({ category, count }) => {
            const Icon = categoryIcons[category];
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-sm border px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider transition cursor-pointer ${
                  isActive
                    ? 'border-blue-600 bg-blue-600 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-white hover:text-slate-900'
                }`}
              >
                <Icon className={`h-3.5 w-3.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>
                  {category} ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Completed Rooms Grid */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredRooms.map((room, index) => {
            const CategoryIcon = categoryIcons[room.category];
            return (
              <motion.article
                key={room.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: Math.min(index * 0.03, 0.25) }}
                className="group flex flex-col justify-between rounded-sm border border-slate-200 bg-white p-4.5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
              >
                <div>
                  {/* Category & Status Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 rounded-sm border border-blue-100 bg-blue-50 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-blue-700">
                      <CategoryIcon className="h-3 w-3 shrink-0" />
                      <span>{room.category}</span>
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-sm border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-700">
                      <CheckCircle2 className="h-3 w-3 shrink-0 text-emerald-600" />
                      <span>{room.status}</span>
                    </span>
                  </div>

                  {/* Room Title & Metadata */}
                  <h3 className="mt-3 text-sm font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-blue-700">
                    {room.name}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[10px] text-slate-400">
                    <span
                      className={`font-bold uppercase ${
                        room.difficulty === 'Medium'
                          ? 'text-amber-600'
                          : room.difficulty === 'Hard'
                          ? 'text-rose-600'
                          : 'text-slate-500'
                      }`}
                    >
                      {room.difficulty}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3 w-3 shrink-0" />
                      <span>{room.duration}</span>
                    </span>
                    {room.note && (
                      <span className="text-blue-600 font-semibold">{room.note}</span>
                    )}
                  </div>

                  {/* Short Description */}
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                    {room.description}
                  </p>

                  {/* Skills Demonstrated */}
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {room.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-sm border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Optional Room Link */}
                {room.roomUrl && (
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <a
                      href={room.roomUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700 transition hover:text-blue-600"
                    >
                      <Cpu className="h-3.5 w-3.5 text-blue-600" />
                      <span>Open TryHackMe Room</span>
                      <ExternalLink className="h-3 w-3 text-slate-400" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Badge Enlarged Preview Modal */}
      <TryHackMeBadgeModal
        badge={selectedBadge}
        profileUrl={tryHackMeProfile.profileUrl}
        onClose={() => setSelectedBadge(null)}
      />
    </div>
  );
}
