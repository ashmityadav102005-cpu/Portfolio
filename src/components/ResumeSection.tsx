/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { basicInfo, schools, collegeInfo, technicalSkills, projects, certifications, hackathonCertificates, contactInfo, personalDetails } from '../data';
import { Mail, Phone, MapPin } from 'lucide-react';

export default function ResumeSection() {
  return (
    <div className="preserve-light mx-auto max-w-[800px] border border-neutral-200/60 bg-white p-5 shadow-md sm:p-12 print:border-none print:shadow-none print:p-0">
      
      {/* Header Container */}
      <div className="border-b-2 border-neutral-900 pb-5 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
        <div className="flex-1">
          <h1 className="text-3xl font-black tracking-tight text-neutral-950 uppercase">{basicInfo.fullName}</h1>
          <p className="text-xs font-mono font-extrabold text-teal-700 tracking-widest uppercase mt-1">
            {basicInfo.careerTitle}
          </p>
          
          {/* Contact Links Bar */}
          <div className="mt-3.5 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-1.5 text-xs text-neutral-600 font-medium">
            <span className="flex items-center gap-1">
              <Mail className="h-3 w-3 text-neutral-400" />
              <span>{contactInfo.email}</span>
            </span>
            <span className="flex items-center gap-1">
              <Phone className="h-3 w-3 text-neutral-400" />
              <span>{contactInfo.phone}</span>
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="h-3 w-3 text-neutral-400" />
              <span className="text-[11px]">Indore, MP, 452010</span>
            </span>
          </div>

          <div className="mt-2 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-1 text-xs font-mono font-semibold text-teal-800">
            <a href={`https://${contactInfo.linkedin}`} target="_blank" rel="noopener noreferrer" className="hover:underline">linkedin.com/in/ashmit-yadav-4106441a6</a>
            <span className="text-neutral-300">|</span>
            <a href={`https://${contactInfo.github}`} target="_blank" rel="noopener noreferrer" className="hover:underline">github.com/ashmityadav102005-cpu</a>
          </div>
        </div>

        {/* Small Passport-style Photo for the Resume */}
        <div className="h-20 w-20 shrink-0 border border-neutral-300 bg-neutral-50 overflow-hidden shadow-sm">
          <img
            src="https://github.com/ashmityadav102005-cpu.png"
            alt={basicInfo.fullName}
            decoding="async"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover print:contrast-110"
          />
        </div>
      </div>

      {/* Narrative Section */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Career Objective
        </h2>
        <p className="mt-2 text-xs leading-relaxed text-neutral-700">
          {basicInfo.objective}
        </p>
      </div>

      {/* Education Block */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Education
        </h2>
        
        <div className="mt-2.5 space-y-4">
          <div>
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-0.5 text-xs">
              <h3 className="font-bold text-neutral-900">{collegeInfo.institute}</h3>
              <span className="font-mono text-neutral-500 font-semibold">2024 – 2028</span>
            </div>
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-xs text-neutral-600 mt-0.5">
              <span>{collegeInfo.branch}{collegeInfo.currentSemester ? ` (${collegeInfo.currentSemester})` : ''}</span>
              <span className="font-mono font-bold">Current CGPA: {collegeInfo.currentCgpa.toFixed(2)}</span>
            </div>
            
            {/* Semester breakdown table for Print */}
            <div className="mt-2.5 max-w-sm rounded border border-neutral-200/60 overflow-hidden">
              <table className="w-full text-[10px] font-mono">
                <thead>
                  <tr className="bg-neutral-50 border-b border-neutral-200">
                    <th className="px-3 py-1 text-left text-neutral-500 font-bold">Academic Term</th>
                    <th className="px-3 py-1 text-right text-neutral-800 font-bold">SGPA Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {collegeInfo.semesters.map((s, idx) => (
                    <tr key={idx}>
                      <td className="px-3 py-1 text-neutral-600">{s.semester}</td>
                      <td className="px-3 py-1 text-right text-neutral-900 font-bold">{s.sgpa.toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {schools.map((school, i) => (
            <div key={i} className="text-xs">
              <div className="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-0.5">
                <h3 className="font-bold text-neutral-900">{school.name}</h3>
                <span className="font-mono text-neutral-500 font-semibold">{school.year}</span>
              </div>
              <div className="flex flex-wrap justify-between gap-x-4 gap-y-0.5 text-neutral-600 mt-0.5">
                <span>{school.level === '12th' ? '12th Senior Secondary Education (Science Stream)' : '10th Secondary Education (CBSE)'}</span>
                <span className="font-mono font-bold">Aggregate: {school.percentage}%</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Projects Block */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Technical Experience
        </h2>
        
        {projects.map((proj, idx) => (
          <div key={idx} className={idx === 0 ? "mt-2.5 text-xs" : "mt-4 pt-3 border-t border-neutral-200/70 text-xs"}>
            <div className="flex flex-wrap justify-between items-baseline gap-x-4 gap-y-0.5 font-bold text-neutral-900">
              <h3>{proj.title}</h3>
              <span className="font-mono text-neutral-500 font-semibold">{proj.duration}</span>
            </div>
            <p className="text-[11px] font-mono text-teal-700 uppercase font-semibold mt-0.5">Role: {proj.role}</p>
            <p className="mt-1.5 text-neutral-700 leading-normal">{proj.description}</p>
            
            <ul className="mt-2 space-y-1 pl-4 list-disc text-neutral-600 text-[11px]">
              {proj.highlights.map((h, i) => (
                <li key={i}>{h}</li>
              ))}
            </ul>
            <p className="mt-2 text-[10px] font-mono text-neutral-500">
              <strong className="text-neutral-700 font-bold">Tech Stack:</strong> {proj.techStack.join(', ')}
            </p>
          </div>
        ))}
      </div>

      {/* Technical Skills Block */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Technical Skills
        </h2>
        
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-y-1.5 gap-x-6 text-xs text-neutral-700">
          <div>
            <strong className="text-neutral-900">Languages:</strong> {technicalSkills.filter(s => s.category === 'Languages').map(s => `${s.name} (${s.level})`).join(', ')}
          </div>
          <div>
            <strong className="text-neutral-900">Core CS:</strong> {technicalSkills.filter(s => s.category === 'Core CS').map(s => s.name).join(', ')}
          </div>
          <div>
            <strong className="text-neutral-900">Back-End & Frameworks:</strong> {technicalSkills.filter(s => s.category === 'Frameworks' || s.category === 'Backend').map(s => s.name).join(', ')}
          </div>
          <div>
            <strong className="text-neutral-900">Front-End:</strong> {technicalSkills.filter(s => s.category === 'Frontend').map(s => s.name).join(', ')}
          </div>
        </div>
      </div>

      {/* Certifications Block */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Certifications
        </h2>
        
        <ul className="mt-2.5 space-y-1.5 text-xs text-neutral-700 list-inside pl-1">
          {certifications.map((cert, idx) => (
            <li key={idx} className="flex items-start gap-1">
              <span className="text-neutral-400 shrink-0 mt-1">&bull;</span>
              <div>
                <strong className="text-neutral-900">{cert.name}</strong> — <span className="text-neutral-500 font-mono font-semibold">{cert.issuer}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Hackathon Certificates Block */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Hackathon Certificates
        </h2>
        
        <ul className="mt-2.5 space-y-1.5 text-xs text-neutral-700 list-inside pl-1">
          {hackathonCertificates.map((hack, idx) => (
            <li key={idx} className="flex items-start gap-1">
              <span className="text-neutral-400 shrink-0 mt-1">&bull;</span>
              <div>
                <strong className="text-neutral-900">{hack.name}</strong> — <span className="text-neutral-500 font-mono font-semibold">{hack.type}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Extracurriculars and Disciplinary credentials */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Achievements & Extracurriculars
        </h2>
        
        <div className="mt-2.5 space-y-2 text-xs text-neutral-700">
          <div>
            <strong className="text-neutral-900">Brazilian Jiu-Jitsu (BJJ) Blue Belt:</strong> Achieved blue belt rank; trains focus and problem solving under load.
          </div>
          <div>
            <strong className="text-neutral-900">National Cadet Corps (NCC):</strong> Completed core training; cultivates leadership, responsibility, and teamwork.
          </div>
          <div>
            <strong className="text-neutral-900">Hobbies:</strong> Martial Arts, Algorithmic Challenges, Fitness.
          </div>
        </div>
      </div>

      {/* Personal Dossier Grid */}
      <div className="mt-6">
        <h2 className="text-xs font-mono font-black uppercase tracking-wider text-neutral-950 border-b border-neutral-300 pb-1">
          Personal Dossier
        </h2>
        
        <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 print:grid-cols-2 gap-y-1 text-[11px] text-neutral-600 font-mono">
          <div>Date of Birth: {personalDetails.dateOfBirth}</div>
          <div>Nationality: {personalDetails.nationality}</div>
          <div>Languages Known: {personalDetails.languages.join(', ')}</div>
          <div>Father's Name: {personalDetails.fathersName}</div>
        </div>
      </div>

      {/* References Block */}
      <div className="mt-6 border-t border-neutral-200 pt-4 text-[10px] text-neutral-500">
        <div className="flex flex-col sm:flex-row print:flex-row justify-between gap-1">
          <span>References: Mr. Atul Bharat (atul@acropolis.in) & Mrs. Shilpa Bhalerao (hodcsit@acropolis.in)</span>
          <span className="shrink-0">Verified B.Tech Candidate 2024-28</span>
        </div>
      </div>

    </div>
  );
}
