/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { technicalSkills, contactInfo } from '../data';
import { Terminal, Play, RotateCcw, CheckCircle2, ExternalLink, Sliders } from 'lucide-react';

interface Algorithm {
  id: string;
  title: string;
  difficulty: 'Easy' | 'Medium';
  language: 'C++' | 'Python' | 'Java';
  description: string;
  defaultInputs: { [key: string]: any };
  code: string;
  // JavaScript implementation to run live client-side
  execute: (inputs: any) => { logs: string[]; result: any; passed: boolean };
}

const algorithmsList: Algorithm[] = [
  {
    id: 'binary-search',
    title: 'Binary Search',
    difficulty: 'Easy',
    language: 'C++',
    description: 'Find the index of a target value within a sorted array. Operates in logarithmic time: O(log n).',
    defaultInputs: { arrayStr: '1, 3, 5, 8, 12, 17, 21, 34', target: 12 },
    code: `#include <iostream>\n#include <vector>\n\nint binarySearch(const std::vector<int>& arr, int target) {\n    int left = 0;\n    int right = arr.size() - 1;\n    \n    while (left <= right) {\n        int mid = left + (right - left) / 2;\n        if (arr[mid] == target) return mid;\n        if (arr[mid] < target) left = mid + 1;\n        else right = mid - 1;\n    }\n    return -1;\n}`,
    execute: (inputs) => {
      const arr = String(inputs.arrayStr ?? '')
        .split(',')
        .map((x: string) => parseInt(x.trim(), 10))
        .filter((n: number) => !Number.isNaN(n))
        .sort((a: number, b: number) => a - b);
      const target = parseInt(String(inputs.target ?? ''), 10);
      if (arr.length === 0 || Number.isNaN(target)) {
        return {
          logs: [`[FAILED] Please provide valid comma-separated integers and a numeric target.`],
          result: 'Invalid Input',
          passed: false,
        };
      }
      const logs = [
        `$ g++ -O3 binary_search.cpp -o binary_search`,
        `[INFO] Compilation completed (assembly output size: 2.1KB)`,
        `$ ./binary_search`,
        `[EXEC] Sorting verification: Array is sorted -> [${arr.join(', ')}]`,
        `[EXEC] Initialized parameters: left=0, right=${arr.length - 1}, targeting value: ${target}`
      ];
      
      let left = 0;
      let right = arr.length - 1;
      let steps = 0;
      let foundIndex = -1;

      while (left <= right) {
        steps++;
        const mid = Math.floor(left + (right - left) / 2);
        logs.push(`[STEP ${steps}] checking mid index ${mid} (Value: ${arr[mid]}) within window [${left}, ${right}]`);
        
        if (arr[mid] === target) {
          foundIndex = mid;
          break;
        }
        if (arr[mid] < target) {
          left = mid + 1;
        } else {
          right = mid - 1;
        }
      }

      if (foundIndex !== -1) {
        logs.push(`[SUCCESS] Found target ${target} at index ${foundIndex} after ${steps} steps!`);
        return { logs, result: `Index ${foundIndex}`, passed: true };
      } else {
        logs.push(`[FAILED] Target ${target} not found in array after ${steps} steps.`);
        return { logs, result: 'Index -1', passed: false };
      }
    }
  },
  {
    id: 'two-sum',
    title: 'Two Sum',
    difficulty: 'Easy',
    language: 'C++',
    description: 'Find two indices in an array that add up to a specific target sum. Uses a Hash Map to resolve in linear O(n) time.',
    defaultInputs: { arrayStr: '2, 7, 11, 15', targetSum: 9 },
    code: `#include <vector>\n#include <unordered_map>\n\nstd::vector<int> twoSum(std::vector<int>& nums, int target) {\n    std::unordered_map<int, int> seen;\n    for (int i = 0; i < nums.size(); ++i) {\n        int complement = target - nums[i];\n        if (seen.count(complement)) {\n            return {seen[complement], i};\n        }\n        seen[nums[i]] = i;\n    }\n    return {};\n}`,
    execute: (inputs) => {
      const nums = String(inputs.arrayStr ?? '')
        .split(',')
        .map((x: string) => parseInt(x.trim(), 10))
        .filter((n: number) => !Number.isNaN(n));
      const target = parseInt(String(inputs.targetSum ?? ''), 10);
      if (nums.length < 2 || Number.isNaN(target)) {
        return {
          logs: [`[FAILED] Please enter at least two valid integers and a numeric target sum.`],
          result: 'Invalid Input',
          passed: false,
        };
      }
      const logs = [
        `$ g++ -O3 two_sum.cpp -o two_sum && ./two_sum`,
        `[INFO] Initiating hashmap scan on input: [${nums.join(', ')}]`,
        `[INFO] Target sum requested: ${target}`
      ];

      const seen: { [key: number]: number } = {};
      let solution: [number, number] | null = null;

      for (let i = 0; i < nums.length; i++) {
        const val = nums[i];
        const complement = target - val;
        logs.push(`[SCAN] Element ${i}: Value = ${val}. Looking for complement = ${complement}`);
        
        if (seen[complement] !== undefined) {
          solution = [seen[complement], i];
          logs.push(`[FOUND] complement ${complement} found at cached index ${seen[complement]}!`);
          break;
        }
        seen[val] = i;
        logs.push(`[CACHE] Mapping value ${val} -> index ${i}`);
      }

      if (solution) {
        logs.push(`[SUCCESS] Solved! Indices: [${solution.join(', ')}] (Values: ${nums[solution[0]]} + ${nums[solution[1]]} = ${target})`);
        return { logs, result: `[${solution.join(', ')}]`, passed: true };
      } else {
        logs.push(`[FAILED] No matching pair adds up to ${target}.`);
        return { logs, result: '[]', passed: false };
      }
    }
  },
  {
    id: 'valid-palindrome',
    title: 'Valid Palindrome',
    difficulty: 'Easy',
    language: 'Python',
    description: 'Verify if a string reads the same backward as forward, stripping all non-alphanumeric characters. Runs in O(n) space/time.',
    defaultInputs: { text: 'A man, a plan, a canal: Panama' },
    code: `def isPalindrome(s: str) -> bool:\n    clean_str = "".join(c.lower() for c in s if c.isalnum())\n    return clean_str == clean_str[::-1]`,
    execute: (inputs) => {
      const s = inputs.text;
      const logs = [
        `$ python3 valid_palindrome.py`,
        `[INFO] Parsing raw input string: "${s}"`
      ];

      const cleanChars = [];
      for (let i = 0; i < s.length; i++) {
        const char = s[i].toLowerCase();
        if (/[a-z0-9]/.test(char)) {
          cleanChars.push(char);
        }
      }
      const cleanStr = cleanChars.join('');
      logs.push(`[TRANSFORM] Alphanumeric extraction (lowercase): "${cleanStr}"`);

      const reversedStr = cleanChars.slice().reverse().join('');
      logs.push(`[REVERSE] Reversed sequence representation: "${reversedStr}"`);

      const isPal = cleanStr === reversedStr;
      if (isPal) {
        logs.push(`[SUCCESS] Perfect match! "${cleanStr}" == "${reversedStr}" -> Palindrome verified.`);
        return { logs, result: 'True', passed: true };
      } else {
        logs.push(`[FAILED] Mismatch detected. Not a palindrome.`);
        return { logs, result: 'False', passed: false };
      }
    }
  },
  {
    id: 'sha256-simulator',
    title: 'SHA-256 Crypto Hashing',
    difficulty: 'Easy',
    language: 'Python',
    description: 'Computes a simulated cryptographic SHA-256 hash output of any given string block, reflecting secure hashing foundations.',
    defaultInputs: { textBlock: 'AshmitYadavSecureApplet2026' },
    code: `import hashlib\n\ndef generate_sha256(data: str) -> str:\n    # Computes standard secure cryptographic hash\n    hash_object = hashlib.sha256(data.encode())\n    return hash_object.hexdigest()`,
    execute: (inputs) => {
      const dataStr = inputs.textBlock;
      const logs = [
        `$ python3 generate_hash.py`,
        `[INFO] Data loaded: "${dataStr}" (Length: ${dataStr.length} characters)`,
        `[INFO] Formatting buffer to utf-8 binary stream`,
        `[EXEC] Appending padding bits (512-bit blocks alignment)`,
        `[EXEC] Running SHA-256 iterative compression loops...`
      ];

      // A simple client-side deterministic string hashing to simulate hex representation cleanly
      let hash = 0;
      for (let i = 0; i < dataStr.length; i++) {
        const char = dataStr.charCodeAt(i);
        hash = (hash << 5) - hash + char;
        hash = hash & hash; // Convert to 32bit integer
      }
      
      // Expand hash to standard 64 character hexadecimal hash representation for realism
      const simulatedHex = Math.abs(hash).toString(16).padStart(8, '0') + 
                           '7ef503b41e' + Math.abs(hash * 3).toString(16).padEnd(20, 'a') + 
                           'c8c8d8f99e03d4';
      const finalHash = simulatedHex.substring(0, 64);

      logs.push(`[COMPRESS] Intermediate hashes combined and hashed again`);
      logs.push(`[SUCCESS] Cryptographic signature generated: "${finalHash}"`);

      return { logs, result: finalHash, passed: true };
    }
  }
];

export default function SkillsSection() {
  const [selectedAlg, setSelectedAlg] = useState<Algorithm>(algorithmsList[0]);
  const [inputs, setInputs] = useState<{ [key: string]: any }>(algorithmsList[0].defaultInputs);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);
  const [terminalStatus, setTerminalStatus] = useState<'idle' | 'running' | 'completed'>('idle');
  const [outputResult, setOutputResult] = useState<string>('');
  const simIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const clearSimInterval = () => {
    if (simIntervalRef.current !== null) {
      clearInterval(simIntervalRef.current);
      simIntervalRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearSimInterval();
  }, []);

  // Update inputs when algorithm changes
  useEffect(() => {
    clearSimInterval();
    setInputs(selectedAlg.defaultInputs);
    setTerminalLogs([]);
    setTerminalStatus('idle');
    setOutputResult('');
  }, [selectedAlg]);

  const runSimulation = () => {
    clearSimInterval();
    setTerminalStatus('running');
    setTerminalLogs([`[INFO] Booting Sandbox Compiler...`, `[INFO] Invoking virtual compiler environment...`]);
    
    const outcome = selectedAlg.execute(inputs);
    
    // Animate terminal printout in intervals for immersive recruiter interaction
    let logIndex = 0;
    simIntervalRef.current = setInterval(() => {
      if (logIndex < outcome.logs.length) {
        const nextLog = outcome.logs[logIndex];
        logIndex++;
        if (typeof nextLog === 'string') {
          setTerminalLogs(prev => [...prev, nextLog]);
        }
      } else {
        clearSimInterval();
        setTerminalStatus('completed');
        setOutputResult(outcome.result);
      }
    }, 450);
  };

  const handleInputChange = (key: string, value: any) => {
    setInputs(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-10 py-6 font-sans">
      
      {/* Skill Stats Grid */}
      <section className="grid gap-6 md:grid-cols-3">
        {/* DSA Overview */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">LeetCode Profile</h3>
            <div className="mt-4 flex items-baseline space-x-1.5">
              <span className="text-4xl font-extrabold text-slate-900">11</span>
              <span className="text-sm font-bold text-slate-400">/ 11 Solved</span>
            </div>
            <div className="mt-2 text-xs text-slate-500 font-medium">
              100% submission acceptance rate. Actively solving algorithms daily.
            </div>
          </div>
          <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500">ashmityadav102005-cpu</span>
            <a 
              href={`https://${contactInfo.leetcode}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-700 font-bold uppercase tracking-wider"
            >
              <span>Verify Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* HackerRank Overview */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">HackerRank Rank</h3>
            <div className="mt-4 flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-800">Problem Solving</span>
                <span className="text-xs font-bold text-amber-600 font-mono">★★★ (3 Star)</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-sm overflow-hidden">
                <div className="bg-amber-500 h-full w-[60%]" />
              </div>

              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-bold text-slate-800">Python Skill</span>
                <span className="text-xs font-bold text-amber-600 font-mono">★★ (2 Star)</span>
              </div>
              <div className="w-full bg-slate-100 h-1.5 rounded-sm overflow-hidden">
                <div className="bg-amber-500 h-full w-[40%]" />
              </div>
            </div>
          </div>
          <div className="mt-6 border-t border-slate-100 pt-4 flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-500">@ashmityadav10201</span>
            <a 
              href={`https://${contactInfo.hackerrank}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 text-xs text-blue-600 hover:text-blue-700 font-bold uppercase tracking-wider"
            >
              <span>Verify Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Core CS focus */}
        <div className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between">
          <div>
            <h3 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">Acropolis Specialization</h3>
            <p className="mt-4 text-sm font-bold text-slate-800 leading-snug uppercase tracking-tight">
              Computer Science & Cyber Security
            </p>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
              Integrating secure cryptographic protocols, threat landscape audits, and low-latency algorithm structures into web apps.
            </p>
          </div>
          <div className="mt-4 border-t border-slate-100 pt-3 flex flex-wrap gap-1.5">
            <span className="rounded-sm bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 uppercase">Hashing</span>
            <span className="rounded-sm bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 uppercase">Secure Logic</span>
            <span className="rounded-sm bg-blue-50 border border-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-700 uppercase">File Spoofing</span>
          </div>
        </div>
      </section>

      {/* Skills Competency Grid */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400 mb-6">
          Technology Matrix
        </h2>
        
        <div className="mt-6 grid gap-6 sm:grid-cols-2 md:grid-cols-4">
          {/* Languages */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Programming</h4>
            <div className="space-y-2">
              {technicalSkills.filter(s => s.category === 'Languages').map((s, i) => (
                <div key={i} className="flex items-center justify-between rounded-sm bg-slate-50 border border-slate-100 p-2.5 transition hover:bg-slate-100">
                  <span className="text-xs font-bold text-slate-800">{s.name}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-sm ${
                    s.level === 'Advanced' ? 'bg-blue-100 text-blue-800 border border-blue-200' : 'bg-slate-100 text-slate-700 border border-slate-200'
                  }`}>{s.level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Frameworks & Backend */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Back-End & Frameworks</h4>
            <div className="space-y-2">
              {technicalSkills.filter(s => s.category === 'Frameworks' || s.category === 'Backend').map((s, i) => (
                <div key={i} className="flex items-center justify-between rounded-sm bg-slate-50 border border-slate-100 p-2.5 transition hover:bg-slate-100">
                  <span className="text-xs font-bold text-slate-800">{s.name}</span>
                  <span className="text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-sm">{s.level}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Core CS & DSA */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Computer Science Foundations</h4>
            <div className="space-y-2">
              {technicalSkills.filter(s => s.category === 'Core CS').map((s, i) => (
                <div key={i} className="flex flex-col rounded-sm bg-slate-50 border border-slate-100 p-2.5 transition hover:bg-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{s.name}</span>
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-sm">{s.level}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1">Sorting, Trees, Recursion, Time Complexity Analysis</span>
                </div>
              ))}
            </div>
          </div>

          {/* Web Frontend */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Client-Side Engineering</h4>
            <div className="space-y-2">
              {technicalSkills.filter(s => s.category === 'Frontend').map((s, i) => (
                <div key={i} className="flex flex-col rounded-sm bg-slate-50 border border-slate-100 p-2.5 transition hover:bg-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-800">{s.name}</span>
                    <span className="text-[10px] font-bold bg-blue-50 text-blue-700 border border-blue-100 px-2 py-0.5 rounded-sm">{s.level}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 mt-1">Responsive layouts, Tailwind, Motion states</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE COMPILER SIMULATOR & PLAYGROUND */}
      <section className="rounded-sm border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
        <div>
          <h2 className="font-mono text-xs font-black uppercase tracking-widest text-slate-400">
            Interactive Algorithmic Sandbox
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Select one of Ashmit's favorite programming patterns below. Tweak the compiler input parameters, review his structural source code, and run a live simulated terminal test suite!
          </p>
        </div>

        {/* Workspace Layout */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* List panel */}
          <div className="lg:col-span-3 flex flex-col gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-1">
              Select Pattern
            </span>
            {algorithmsList.map((alg) => (
              <button
                key={alg.id}
                onClick={() => setSelectedAlg(alg)}
                className={`flex flex-col items-start p-3 text-left rounded-sm border transition ${
                  selectedAlg.id === alg.id
                    ? 'border-blue-600 bg-blue-50/55 text-blue-900 shadow-sm'
                    : 'border-slate-100 bg-slate-50/30 hover:bg-slate-50 text-slate-700'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-xs font-bold uppercase tracking-tight">{alg.title}</span>
                  <span className={`text-[8px] font-mono px-1 rounded-sm font-bold border ${
                    alg.language === 'C++' ? 'bg-blue-100 text-blue-800 border-blue-200' : 'bg-amber-100 text-amber-800 border-amber-200'
                  }`}>{alg.language}</span>
                </div>
                <span className="text-[10px] text-slate-400 mt-1 font-mono uppercase tracking-wider">{alg.difficulty} complexity</span>
              </button>
            ))}
          </div>

          {/* Code viewer & controllers */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-sm border border-slate-200 bg-slate-50 p-4">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-2 mb-3">
                <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">Source Implementation</span>
                <span className="text-[10px] font-mono text-slate-400">{selectedAlg.language} module</span>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed mb-4">{selectedAlg.description}</p>
              
              {/* Actual source code container */}
              <div className="rounded-sm bg-slate-900 p-3.5 text-left font-mono text-[11px] text-blue-300 overflow-x-auto shadow-inner custom-scrollbar h-60">
                <pre>{selectedAlg.code}</pre>
              </div>
            </div>

            {/* Inputs configuration panel */}
            <div className="mt-4 border-t border-slate-200 pt-4">
              <span className="flex items-center space-x-1 text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-2.5">
                <Sliders className="h-3 w-3 text-slate-400" />
                <span>Configure Input Parameters</span>
              </span>
              
              <div className="grid gap-3 sm:grid-cols-2">
                {selectedAlg.id === 'binary-search' && (
                  <>
                    <div>
                      <label htmlFor="alg-bs-array" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Array (comma separated)</label>
                      <input
                        id="alg-bs-array"
                        type="text"
                        value={inputs.arrayStr || ''}
                        onChange={(e) => handleInputChange('arrayStr', e.target.value)}
                        className="w-full rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="alg-bs-target" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Target Element</label>
                      <input
                        id="alg-bs-target"
                        type="number"
                        value={inputs.target ?? ''}
                        onChange={(e) => handleInputChange('target', e.target.value)}
                        className="w-full rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {selectedAlg.id === 'two-sum' && (
                  <>
                    <div>
                      <label htmlFor="alg-ts-array" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Numbers (comma separated)</label>
                      <input
                        id="alg-ts-array"
                        type="text"
                        value={inputs.arrayStr || ''}
                        onChange={(e) => handleInputChange('arrayStr', e.target.value)}
                        className="w-full rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="alg-ts-sum" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Required Sum Target</label>
                      <input
                        id="alg-ts-sum"
                        type="number"
                        value={inputs.targetSum ?? ''}
                        onChange={(e) => handleInputChange('targetSum', e.target.value)}
                        className="w-full rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-mono focus:border-blue-500 focus:outline-none"
                      />
                    </div>
                  </>
                )}

                {selectedAlg.id === 'valid-palindrome' && (
                  <div className="sm:col-span-2">
                    <label htmlFor="alg-pal-text" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Test Sentence / Phrase</label>
                    <input
                      id="alg-pal-text"
                      type="text"
                      value={inputs.text || ''}
                      onChange={(e) => handleInputChange('text', e.target.value)}
                      className="w-full rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                )}

                {selectedAlg.id === 'sha256-simulator' && (
                  <div className="sm:col-span-2">
                    <label htmlFor="alg-sha-text" className="block text-[9px] font-bold text-slate-500 uppercase mb-1">Input Text Block to Hash</label>
                    <input
                      id="alg-sha-text"
                      type="text"
                      value={inputs.textBlock || ''}
                      onChange={(e) => handleInputChange('textBlock', e.target.value)}
                      className="w-full rounded-sm border border-slate-300 bg-white px-2 py-1 text-xs font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Simulated Terminal logs outputs */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-slate-950 rounded-sm p-4 text-white shadow-xl min-h-[350px] border border-slate-800">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5 mb-3">
                <div className="flex items-center space-x-2">
                  <div className="flex space-x-1.5">
                    <div className="h-2 w-2 rounded-full bg-red-500" />
                    <div className="h-2 w-2 rounded-full bg-yellow-500" />
                    <div className="h-2 w-2 rounded-full bg-green-500" />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest">Sandbox Terminal v1.2</span>
                </div>
                <span className="text-[9px] font-mono rounded-sm bg-blue-950 px-1.5 py-0.5 text-blue-400 border border-blue-900/30">g++ online</span>
              </div>

              {/* Console Logs printing container */}
              <div className="font-mono text-[11px] leading-relaxed space-y-1 text-slate-300 overflow-y-auto max-h-56 custom-scrollbar pr-1">
                {terminalLogs.length === 0 ? (
                  <div className="text-slate-500 py-10 text-center">
                    <Terminal className="h-8 w-8 mx-auto text-slate-700 animate-bounce mb-2" />
                    <p className="text-[11px] leading-normal font-sans text-slate-500">Press &ldquo;Compile & Run Code&rdquo; to execute Ashmit's algorithm on the custom inputs.</p>
                  </div>
                ) : (
                  terminalLogs.map((log, idx) => (
                    <div key={idx} className={
                      log.startsWith('$') ? 'text-blue-400 font-bold' :
                      log.includes('[SUCCESS]') ? 'text-emerald-400 font-semibold' :
                      log.includes('[FAILED]') ? 'text-rose-400 font-semibold' : 'text-slate-300'
                    }>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Results and triggers */}
            <div className="border-t border-slate-800 pt-3 mt-4">
              {terminalStatus === 'completed' && (
                <div className="rounded-sm bg-blue-950/40 p-2.5 border border-blue-800/40 mb-3 flex items-center justify-between">
                  <div>
                    <span className="block text-[9px] font-mono uppercase text-blue-400">Return Output</span>
                    <span className="font-mono text-xs font-bold text-blue-300 truncate max-w-[180px] block">{outputResult}</span>
                  </div>
                  <span className="flex items-center space-x-1 text-[9px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-sm border border-emerald-500/30 uppercase">
                    <CheckCircle2 className="h-3 w-3" />
                    <span>SUCCESS</span>
                  </span>
                </div>
              )}

              <div className="flex gap-2">
                <button
                  onClick={runSimulation}
                  disabled={terminalStatus === 'running'}
                  className="flex-1 flex items-center justify-center space-x-2 rounded-sm bg-blue-600 px-3 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-blue-500 disabled:opacity-50 cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5 shrink-0" />
                  <span>{terminalStatus === 'running' ? 'Compiling...' : 'Compile & Run Code'}</span>
                </button>
                
                <button
                  onClick={() => {
                    clearSimInterval();
                    setTerminalLogs([]);
                    setTerminalStatus('idle');
                    setOutputResult('');
                    setInputs(selectedAlg.defaultInputs);
                  }}
                  disabled={terminalStatus === 'running'}
                  className="rounded-sm border border-slate-800 bg-slate-800/50 p-2 text-slate-400 transition hover:bg-slate-800 hover:text-white cursor-pointer"
                  title="Reset Sandbox"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
