/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { collegeInfo, schools, certifications, hackathonCertificates, competitions } from '../data';
import { GraduationCap, Award, Calendar, CheckCircle2, TrendingUp, Cpu, Trophy } from 'lucide-react';

export default function EducationSection() {
  const [hoveredSem, setHoveredSem] = useState<string | null>(null);

  // Define SVG coordinate metrics for custom responsive academic chart
  const padding = { top: 30, right: 35, bottom: 40, left: 55 };
  const chartWidth = 550;
  const chartHeight = 220;

  // Derive SGPA chart points directly from collegeInfo.semesters
  const dataPoints = collegeInfo.semesters.map((s, idx) => ({
    x: idx,
    label: s.semester,
    val: s.sgpa,
    color: idx === collegeInfo.semesters.length - 1 ? '#1d4ed8' : '#2563eb',
  }));

  // Helper coordinate mapper
  const getX = (index: number) => {
    const usableWidth = chartWidth - padding.left - padding.right;
    const divisor = Math.max(1, dataPoints.length - 1);
    return padding.left + (index / divisor) * usableWidth;
  };

  const getY = (value: number) => {
    const usableHeight = chartHeight - padding.top - padding.bottom;
    const minVal = 6.0;
    const maxVal = 7.5;
    const scale = (value - minVal) / (maxVal - minVal);
    return chartHeight - padding.bottom - scale * usableHeight;
  };

  // Generate SVG path strings
  const linePath = dataPoints.map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${getX(p.x)} ${getY(p.val)}`).join(' ');
  const areaPath = `${linePath} L ${getX(dataPoints[dataPoints.length - 1].x)} ${getY(6.0)} L ${getX(dataPoints[0].x)} ${getY(6.0)} Z`;

  return (
    <div className="space-y-10 py-6 font-sans">
      
      {/* Education Timeline */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
          Academic Narrative
        </h2>
        
        {/* Timeline body */}
        <div className="mt-8 relative border-l border-slate-200 pl-6 space-y-8 ml-3.5">
          
          {/* College Timeline Node */}
          <div className="relative">
            {/* Timeline Dot Indicator */}
            <div className="absolute -left-[35px] top-1 flex h-6.5 w-6.5 items-center justify-center rounded-sm bg-blue-50 text-blue-600 ring-4 ring-white border border-blue-500">
              <GraduationCap className="h-3.5 w-3.5" />
            </div>

            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">
                  Affiliated to RGPV Bhopal
                </span>
                <span className="mt-1 sm:mt-0 inline-flex items-center space-x-1.5 rounded-sm bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-mono font-bold text-slate-600">
                  <Calendar className="h-3 w-3 text-slate-400" />
                  <span>2024 – 2028</span>
                </span>
              </div>
              
              <h3 className="mt-1.5 text-base font-extrabold text-slate-900 leading-snug uppercase tracking-tight">
                B.Tech in Computer Science & Engineering
              </h3>
              <p className="text-xs font-bold text-slate-500">{collegeInfo.institute}</p>
              
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <div className="inline-flex items-center space-x-1.5 rounded-sm bg-blue-50 border border-blue-100 px-2.5 py-1 text-xs font-bold text-blue-700 uppercase tracking-wide">
                  <span>Specialization: Cyber Security</span>
                </div>
                {collegeInfo.currentSemester && (
                  <div className="inline-flex items-center space-x-1.5 rounded-sm bg-slate-100 border border-slate-200 px-2.5 py-1 text-xs font-mono font-bold text-slate-700 uppercase tracking-wide">
                    <span>{collegeInfo.currentSemester}</span>
                  </div>
                )}
              </div>

              {/* CGPA display */}
              <div className="mt-4 rounded-sm bg-slate-50 p-3.5 max-w-sm flex items-center justify-between border border-slate-100">
                <div>
                  <span className="block text-[10px] font-mono uppercase text-slate-400">Cumulative CGPA</span>
                  <span className="text-xl font-mono font-black text-slate-800">{collegeInfo.currentCgpa.toFixed(2)}</span>
                </div>
                <div className="text-right border-l border-slate-200 pl-4">
                  <span className="inline-flex items-center space-x-1 text-emerald-600 text-xs font-bold font-mono uppercase tracking-wider">
                    <TrendingUp className="h-4 w-4 animate-bounce" />
                    <span>Upward Curve</span>
                  </span>
                  <span className="block text-[9px] text-slate-400 mt-0.5">Improving consecutive terms</span>
                </div>
              </div>
            </div>
          </div>

          {/* Schooling Nodes */}
          {schools.map((school, i) => (
            <div key={i} className="relative">
              {/* Timeline Dot Indicator */}
              <div className="absolute -left-[35px] top-1 flex h-6.5 w-6.5 items-center justify-center rounded-sm bg-slate-100 text-slate-500 ring-4 ring-white border border-slate-200">
                <Calendar className="h-3.5 w-3.5" />
              </div>

              <div>
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400">
                    {school.level === '10th' ? `${school.level} Secondary (${school.board})` : `${school.level} Intermediate (${school.board})`}
                  </span>
                  <span className="mt-1 sm:mt-0 inline-flex items-center space-x-1.5 rounded-sm bg-slate-100 border border-slate-200 px-2.5 py-0.5 text-[10px] font-mono font-bold text-slate-500">
                    <Calendar className="h-3 w-3" />
                    <span>Graduated {school.year}</span>
                  </span>
                </div>

                <h3 className="mt-1.5 text-sm font-bold text-slate-900 uppercase tracking-tight">
                  {school.level === '10th' ? 'Secondary Education (High School)' : 'Senior Secondary Education (Science Stream)'}
                </h3>
                <p className="text-xs text-slate-500 font-bold uppercase">{school.name}</p>

                {/* Score */}
                <div className="mt-2.5 inline-flex items-center space-x-1 rounded-sm bg-slate-50 border border-slate-100 px-2 py-0.5 text-xs font-bold text-slate-600">
                  <span>Aggregate:</span>
                  <strong className="font-mono text-slate-800 font-bold">{school.percentage}%</strong>
                </div>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* Grid: Charts & Certifications */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* custom SGPA trajectory Line Chart */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
                Semester SGPA Progression
              </h3>
              <span className="text-[9px] font-mono rounded-sm bg-blue-50 border border-blue-100 px-2 py-0.5 text-blue-700 font-bold uppercase tracking-wider">
                Active Trend
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Visual trajectory representing term-wise improvement showing adaptive learning.
            </p>

            {/* Render Custom Responsive SVG Line/Area Chart */}
            <div className="mt-6 flex justify-center w-full bg-slate-50/50 p-2.5 rounded-sm border border-slate-100 shadow-sm">
              <svg 
                viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                role="img"
                aria-label="Semester SGPA progression chart from Sem 1 to Sem 5"
                className="w-full h-auto overflow-visible select-none"
              >
                {/* Horizontal helper gridlines */}
                {[6.0, 6.5, 7.0, 7.5].map((val) => (
                  <g key={val} className="opacity-40">
                    <line 
                      x1={padding.left} 
                      y1={getY(val)} 
                      x2={chartWidth - padding.right} 
                      y2={getY(val)} 
                      stroke="#cbd5e1" 
                      strokeWidth={1}
                      strokeDasharray="4 4"
                      className="dark:stroke-slate-700"
                    />
                    <text 
                      x={padding.left - 10} 
                      y={getY(val) + 4} 
                      textAnchor="end" 
                      className="font-mono text-[10px] fill-slate-400 font-semibold"
                    >
                      {val.toFixed(2)}
                    </text>
                  </g>
                ))}

                {/* Area Gradient */}
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity="0.0" />
                  </linearGradient>
                </defs>

                {/* Draw Gradient Area under Line */}
                <path d={areaPath} fill="url(#areaGrad)" />

                {/* Draw Connected Line */}
                <path 
                  d={linePath} 
                  fill="none" 
                  stroke="#2563eb" 
                  strokeWidth={2.5} 
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Draw X-axis label ticks */}
                {dataPoints.map((p) => (
                  <g key={p.x}>
                    <line 
                      x1={getX(p.x)} 
                      y1={chartHeight - padding.bottom} 
                      x2={getX(p.x)} 
                      y2={chartHeight - padding.bottom + 5} 
                      stroke="#cbd5e1" 
                      strokeWidth={1}
                      className="dark:stroke-slate-700"
                    />
                    <text 
                      x={getX(p.x)} 
                      y={chartHeight - padding.bottom + 20} 
                      textAnchor="middle" 
                      className="font-mono text-[10px] fill-slate-500 font-bold"
                    >
                      {p.label}
                    </text>
                  </g>
                ))}

                {/* Draw Data Points (interactive circles) */}
                {dataPoints.map((p) => (
                  <g 
                    key={p.x}
                    onMouseEnter={() => setHoveredSem(p.label)}
                    onMouseLeave={() => setHoveredSem(null)}
                    className="cursor-pointer"
                  >
                    <circle 
                      cx={getX(p.x)} 
                      cy={getY(p.val)} 
                      r={hoveredSem === p.label ? 7 : 5} 
                      fill="#ffffff" 
                      stroke={p.color} 
                      strokeWidth={3}
                      className="transition-all duration-150 dark:fill-slate-900"
                    />
                    
                    {/* Floating SGPA tooltip label */}
                    <g className={`transition-opacity duration-200 ${
                      hoveredSem === p.label ? 'opacity-100' : 'opacity-80'
                    }`}>
                      <rect 
                        x={getX(p.x) - 22} 
                        y={getY(p.val) - 26} 
                        width={44} 
                        height={18} 
                        rx={1} 
                        fill="#1e293b"
                        className="dark:fill-blue-600"
                      />
                      <text 
                        x={getX(p.x)} 
                        y={getY(p.val) - 14} 
                        textAnchor="middle" 
                        className="font-mono text-[9px] fill-white font-bold"
                      >
                        {p.val.toFixed(2)}
                      </text>
                    </g>
                  </g>
                ))}
              </svg>
            </div>
          </div>

          <div className="rounded-sm bg-slate-950 p-4.5 text-white flex flex-col justify-between border border-slate-800">
            <div className="flex items-start space-x-3">
              <Cpu className="h-6 w-6 text-blue-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold font-mono text-blue-400 uppercase tracking-widest">
                  Academic Growth Philosophy
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  &ldquo;A computer science journey is measured by cumulative progress. Adapting to more complex theories from Sem 1 to Sem 5 allowed me to build resilient study frameworks that show in my continuous improvement.&rdquo;
                </p>
              </div>
            </div>

            <div className="mt-4 border-t border-slate-800 pt-3 flex justify-between items-center text-[10px] font-mono text-slate-500 uppercase tracking-wider">
              <span>B.Tech CSE - Cyber Spec</span>
              <span>2024 - 2028</span>
            </div>
          </div>
        </div>

        {/* Certifications and credentials list */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
              Professional Certifications
            </h3>
            
            <div className="mt-5 space-y-4">
              {certifications.map((cert, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-blue-50 border border-blue-100 text-blue-600">
                    <Award className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-tight">{cert.name}</h4>
                    <span className="text-[9px] font-mono uppercase font-bold text-slate-400">{cert.issuer}</span>
                    <p className="mt-0.5 text-xs text-slate-500 leading-snug">{cert.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hackathon Certificates */}
          <div className="mt-6 border-t border-slate-100 pt-4">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Hackathon Certificates
            </h4>
            <div className="mt-3 space-y-3.5">
              {hackathonCertificates.map((hack, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-blue-50 border border-blue-100 text-blue-600">
                    <Trophy className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-tight">{hack.name}</h4>
                    <span className="text-[9px] font-mono uppercase font-bold text-slate-400">{hack.type}</span>
                    <p className="mt-0.5 text-xs text-slate-500 leading-snug">{hack.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Extracurricular college competition */}
          <div className="mt-6 border-t border-slate-100 pt-4">
            <h4 className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
              Campus Accomplishments
            </h4>
            <div className="mt-2.5 space-y-3">
              {competitions.map((comp, idx) => (
                <div key={idx} className="flex gap-3">
                  <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-sm bg-blue-50 border border-blue-100 text-blue-600">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 uppercase tracking-tight">{comp.name}</h4>
                    <span className="text-[9px] font-mono uppercase text-slate-400">{comp.type}</span>
                    <p className="mt-0.5 text-xs text-slate-500 leading-snug">{comp.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
