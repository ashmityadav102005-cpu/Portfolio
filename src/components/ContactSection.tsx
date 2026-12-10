/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { references, contactInfo } from '../data';
import { Inquiry } from '../types';
import { Mail, Send, CheckCircle2, User, Building2, MessageSquare, Phone, MapPin, Trash2, Database, Key } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [inquiries, setInquiries] = useState<Inquiry[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [showConsole, setShowConsole] = useState(false);
  const submitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load inquiries from localStorage on mount
  useEffect(() => {
    try {
      const cached = localStorage.getItem('ashmit_portfolio_inquiries');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) {
          setInquiries(parsed);
        }
      }
    } catch {
      // Ignore malformed or blocked localStorage
    }
    return () => {
      if (submitTimerRef.current !== null) {
        clearTimeout(submitTimerRef.current);
      }
    };
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const newInquiry: Inquiry = {
      id: Math.random().toString(36).substring(2, 9),
      name: trimmedName,
      company: company.trim() || 'Independent Recruiter',
      email: trimmedEmail,
      message: trimmedMessage,
      timestamp: new Date().toLocaleString()
    };

    const updated = [newInquiry, ...inquiries];
    setInquiries(updated);
    try {
      localStorage.setItem('ashmit_portfolio_inquiries', JSON.stringify(updated));
    } catch {
      // Storage may be full or restricted in private mode
    }

    setIsSubmitted(true);
    setName('');
    setCompany('');
    setEmail('');
    setMessage('');

    if (submitTimerRef.current !== null) {
      clearTimeout(submitTimerRef.current);
    }
    submitTimerRef.current = setTimeout(() => {
      setIsSubmitted(false);
    }, 4000);
  };

  const handleDeleteInquiry = (id: string) => {
    const filtered = inquiries.filter(i => i.id !== id);
    setInquiries(filtered);
    try {
      localStorage.setItem('ashmit_portfolio_inquiries', JSON.stringify(filtered));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="space-y-10 py-6 font-sans">
      
      {/* Contact Form and Quick Details */}
      <div className="grid gap-6 md:grid-cols-12">
        
        {/* Contact Form Container */}
        <div className="md:col-span-7 rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
            Secure Inquiry Channel
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Drop a message to initiate contact. This form uses local storage validation so you can inspect your inquiry in the Recruiter Console.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Your Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full rounded-sm border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-xs focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-company" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Company / Organization</label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                  <input
                    id="contact-company"
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Acme Corp"
                    className="w-full rounded-sm border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-xs focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200"
                  />
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Your Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane@company.com"
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-xs focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Inquiry / Proposal *</label>
              <div className="relative">
                <MessageSquare className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Describe your role requirements, tech stack details, or schedule request..."
                  className="w-full rounded-sm border border-slate-200 bg-slate-50/50 py-2.5 pl-10 pr-4 text-xs focus:border-blue-500 focus:bg-white focus:outline-none transition-all duration-200"
                />
              </div>
            </div>

            {/* Submit Trigger with status feedback */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="submit"
                className="flex items-center space-x-2 rounded-sm bg-blue-600 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Submit Secure Message</span>
              </button>

              {isSubmitted && (
                <div className="flex items-center space-x-1.5 text-emerald-600 text-xs font-bold font-mono uppercase tracking-wider">
                  <CheckCircle2 className="h-4 w-4 animate-bounce" />
                  <span>MESSAGE PERSISTED SECURELY!</span>
                </div>
              )}
            </div>
          </form>
        </div>

        {/* Channels card */}
        <div className="md:col-span-5 rounded-sm border border-slate-200 bg-slate-50 p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
              Direct Ingress Address
            </h2>
            <p className="text-xs text-slate-500 mt-1 leading-normal">
              Indore-based web developer and cybersecurity enthusiast available for full-time web development opportunities.
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start space-x-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-white shadow-sm text-slate-600 border border-slate-200">
                  <Mail className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">Email</span>
                  <a href={`mailto:${contactInfo.email}`} className="text-xs font-bold text-slate-800 hover:underline">{contactInfo.email}</a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-white shadow-sm text-slate-600 border border-slate-200">
                  <Phone className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">Phone</span>
                  <a href={`tel:${contactInfo.phone}`} className="text-xs font-bold text-slate-800 hover:underline">{contactInfo.phone}</a>
                </div>
              </div>

              <div className="flex items-start space-x-3.5">
                <div className="flex h-8 w-8 items-center justify-center rounded-sm bg-white shadow-sm text-slate-600 border border-slate-200">
                  <MapPin className="h-4 w-4 text-blue-600" />
                </div>
                <div>
                  <span className="block text-[9px] font-mono font-bold text-slate-400 uppercase tracking-wider">Location</span>
                  <span className="text-xs font-bold text-slate-700 leading-tight block max-w-xs">{contactInfo.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200/60 flex gap-3">
            <button
              type="button"
              onClick={() => setShowConsole(!showConsole)}
              className="flex-1 flex items-center justify-center space-x-1.5 rounded-sm border border-slate-200 bg-white py-2 text-xs font-bold uppercase tracking-wider text-slate-700 transition hover:bg-slate-100 cursor-pointer"
            >
              <Database className="h-3.5 w-3.5 text-slate-500" />
              <span>{showConsole ? 'Hide Console' : 'Recruiter Console'}</span>
            </button>
            <div className="flex items-center justify-center shrink-0 w-8 h-8 rounded-sm bg-blue-100 border border-blue-200 text-blue-800">
              <Key className="h-4 w-4 animate-pulse" />
            </div>
          </div>
        </div>
      </div>

      {/* Recruiter Console Drawer */}
      {showConsole && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="rounded-sm border border-slate-800 bg-slate-950 text-white p-5 shadow-inner"
        >
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
            <div className="flex items-center space-x-2">
              <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <h3 className="font-mono text-xs font-bold text-blue-400 uppercase tracking-wider">
                Recruiter Query Console (Persistent Logs)
              </h3>
            </div>
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Total Queries: {inquiries.length}</span>
          </div>

          {inquiries.length === 0 ? (
            <p className="text-xs text-slate-500 font-mono text-center py-6 uppercase tracking-wider">
              $ cat /var/log/inquiries.log --empty (No inquiries stored locally yet)
            </p>
          ) : (
            <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar pr-1">
              {inquiries.map((inq) => (
                <div key={inq.id} className="rounded-sm bg-slate-900 p-3.5 border border-slate-800 text-left font-mono text-[11px] leading-relaxed relative group">
                  <button
                    type="button"
                    onClick={() => handleDeleteInquiry(inq.id)}
                    className="absolute top-2 right-2 text-slate-500 hover:text-red-400 transition opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
                    title="Delete Record"
                    aria-label={`Delete inquiry from ${inq.name}`}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>

                  <div className="flex flex-col sm:flex-row sm:justify-between font-bold text-blue-400 border-b border-slate-800 pb-1 mb-2 uppercase tracking-wide">
                    <span>ID: {inq.id} | From: {inq.name} ({inq.company})</span>
                    <span className="text-slate-500 text-[10px]">{inq.timestamp}</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Email:</span> <a href={`mailto:${inq.email}`} className="text-blue-300 underline">{inq.email}</a>
                  </div>
                  <div className="mt-1.5 text-slate-200 leading-relaxed whitespace-pre-wrap font-sans">
                    <span className="text-slate-400 font-mono font-bold text-[11px]">Message:</span> &ldquo;{inq.message}&rdquo;
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>
      )}

      {/* References Section */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
          Professional Endorsements & References
        </h2>
        <p className="text-xs text-slate-400 mt-1">
          Feel free to connect directly with academic administrators at Acropolis Group of Institutions to verify academic integrity.
        </p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {references.map((ref, idx) => (
            <div key={idx} className="rounded-sm border border-slate-200 bg-slate-50/50 p-5 flex flex-col justify-between transition hover:border-blue-600 hover:bg-blue-50/10">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900 uppercase tracking-tight">{ref.name}</h3>
                <p className="text-xs font-bold text-blue-600 font-mono mt-0.5 uppercase">{ref.title}</p>
                <p className="text-[11px] text-slate-400 font-bold uppercase">{ref.organization}</p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3.5 flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Institutional Email</span>
                <a
                  href={`mailto:${ref.email}`}
                  className="inline-flex items-center space-x-1.5 text-xs text-blue-700 hover:text-blue-600 font-extrabold uppercase tracking-wide"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0" />
                  <span className="underline">{ref.email}</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
