/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type TryHackMeCategory =
  | 'Networking'
  | 'Linux'
  | 'Web Security'
  | 'Cybersecurity Fundamentals'
  | 'Digital Forensics'
  | 'Security Operations';

export interface TryHackMeProfile {
  username: string;
  profileUrl: string;
  joinedDate: string;
  location: string;
  bio: string;
  totalCompletedRooms: number;
  totalEarnedBadges: number;
  ranking: string;
  highestLeague: string;
  capabilityScore: number;
  yearlyEvents: number;
  /** Add completed TryHackMe learning path titles here when finished */
  completedLearningPaths: string[];
}

export interface TryHackMeRoom {
  id: string;
  name: string;
  description: string;
  category: TryHackMeCategory;
  difficulty: 'Info' | 'Easy' | 'Medium' | 'Hard';
  duration: string;
  skills: string[];
  status: 'Completed';
  roomUrl?: string;
  /** Optional note if multiple variants/modules of the room were completed */
  note?: string;
}

export interface TryHackMeBadge {
  id: string;
  name: string;
  imageUrl: string;
  description: string;
  achievementInfo: string;
  category: TryHackMeCategory;
  relatedRooms: string[];
}

/**
 * Centralized TryHackMe Hands-on Cybersecurity Profile & Lab Data
 *
 * Easily maintain this file as you complete more rooms, paths, or earn new badges:
 * - Update stats in `tryHackMeProfile`
 * - Add new completed rooms to `tryHackMeRooms`
 * - Store new badge images inside `/public/tryhackme/badges/` and register them in `tryHackMeBadges`
 */
export const tryHackMeProfile: TryHackMeProfile = {
  username: 'ashmityadav',
  profileUrl: 'https://tryhackme.com/p/ashmityadav',
  joinedDate: 'Sep 2025',
  location: 'India',
  bio: 'Cybersecurity enthusiast and B.Tech Cyber Security student passionate about ethical hacking, penetration testing, and information security. Actively learning through hands-on labs.',
  totalCompletedRooms: 19,
  totalEarnedBadges: 3,
  ranking: 'Top 25%',
  highestLeague: 'Silver',
  capabilityScore: 34,
  yearlyEvents: 412,
  completedLearningPaths: [],
};

export const tryHackMeBadges: TryHackMeBadge[] = [
  {
    id: 'network-hog',
    name: 'Network Hog',
    imageUrl: '/tryhackme/badges/network-hog.png',
    description:
      'Awarded for completing core networking labs and demonstrating strong command of network protocols, traffic flow, and network discovery fundamentals.',
    achievementInfo: 'Earned on TryHackMe · Networking Hands-on Labs',
    category: 'Networking',
    relatedRooms: [
      'Introductory Networking',
      'What is Networking?',
      'DNS in Detail',
      'Nmap Basic Port Scans',
    ],
  },
  {
    id: 'cat-linux-txt',
    name: 'cat linux.txt',
    imageUrl: '/tryhackme/badges/cat-linux-txt.png',
    description:
      'Awarded for getting hands-on with the Linux command line, navigating the filesystem, inspecting files, and executing shell fundamentals.',
    achievementInfo: 'Earned on TryHackMe · Linux Fundamentals Lab',
    category: 'Linux',
    relatedRooms: ['Linux Fundamentals Part 1'],
  },
  {
    id: 'webbed',
    name: 'Webbed',
    imageUrl: '/tryhackme/badges/webbed.png',
    description:
      'Awarded for understanding how the web operates under the hood—covering HTTP requests/responses, DNS resolution, and core web application mechanics.',
    achievementInfo: 'Earned on TryHackMe · Web Fundamentals Labs',
    category: 'Web Security',
    relatedRooms: [
      'HTTP in Detail',
      'DNS in Detail',
      'Web Application Basics',
    ],
  },
];

export const tryHackMeRooms: TryHackMeRoom[] = [
  // Networking
  {
    id: 'introductory-networking',
    name: 'Introductory Networking',
    description:
      'Explored the OSI and TCP/IP models, encapsulation, subnetting concepts, and core networking utilities including ping, traceroute, and whois.',
    category: 'Networking',
    difficulty: 'Easy',
    duration: '20 min',
    skills: ['OSI Model', 'TCP/IP', 'Network Diagnostics', 'Packet Encapsulation'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/introtonetworking',
  },
  {
    id: 'what-is-networking',
    name: 'What is Networking?',
    description:
      'Built foundational knowledge of IP addressing, MAC addresses, routing fundamentals, and how devices communicate across local and wide-area networks.',
    category: 'Networking',
    difficulty: 'Info',
    duration: '30 min',
    skills: ['IP & MAC Addressing', 'Ping & ICMP', 'Routing Basics'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/whatisnetworking',
  },
  {
    id: 'dns-in-detail',
    name: 'DNS in Detail',
    description:
      'Analyzed domain hierarchy, DNS record types (A, AAAA, CNAME, MX, TXT), recursive queries, and hands-on domain lookup diagnostics.',
    category: 'Networking',
    difficulty: 'Easy',
    duration: '45 min',
    skills: ['DNS Architecture', 'DNS Records', 'Name Resolution'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/dnsindetail',
  },
  {
    id: 'openvpn',
    name: 'OpenVPN',
    description:
      'Configured secure VPN tunneling to connect directly to isolated TryHackMe lab networks and verified encrypted lab connectivity.',
    category: 'Networking',
    difficulty: 'Easy',
    duration: '45 min',
    skills: ['VPN Tunneling', 'OpenVPN Configuration', 'Lab Network Access'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/openvpn',
  },
  {
    id: 'nmap-basic-port-scans',
    name: 'Nmap Basic Port Scans',
    description:
      'Practiced active network reconnaissance with Nmap using TCP Connect, SYN stealth, and UDP port scanning techniques while interpreting TCP flags.',
    category: 'Networking',
    difficulty: 'Easy',
    duration: '120 min',
    skills: ['Nmap', 'TCP/UDP Port Scanning', 'Network Reconnaissance'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/nmap02',
  },

  // Web Security
  {
    id: 'http-in-detail',
    name: 'HTTP in Detail',
    description:
      'Dissected HTTP request methods, headers, cookies, status codes, and client-server communication flows essential to web security testing.',
    category: 'Web Security',
    difficulty: 'Easy',
    duration: '30 min',
    skills: ['HTTP Protocol', 'Headers & Cookies', 'Status Codes'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/httpindetail',
  },
  {
    id: 'web-application-basics',
    name: 'Web Application Basics',
    description:
      'Examined web application architecture, URL components, request/response lifecycles, and foundational attack surfaces in modern web apps.',
    category: 'Web Security',
    difficulty: 'Easy',
    duration: '120 min',
    skills: ['Web Architecture', 'Request Analysis', 'Web Attack Surface'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/webapplicationbasics',
  },
  {
    id: 'owasp-top-10-2025-iaaa',
    name: 'OWASP Top 10 2025: IAAA Failures',
    description:
      'Investigated critical web security weaknesses across Identity, Authentication, Authorisation, and Accountability including broken access control and logging gaps.',
    category: 'Web Security',
    difficulty: 'Easy',
    duration: '30 min',
    skills: ['OWASP Top 10 (2025)', 'Access Control', 'Authentication Security'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/owasptopten2025one',
  },
  {
    id: 'waf-introduction',
    name: 'WAF: Introduction',
    description:
      'Learned how Web Application Firewalls inspect HTTP traffic, detect malicious payloads via signatures and behavioral rules, and defend web applications.',
    category: 'Web Security',
    difficulty: 'Easy',
    duration: '60 min',
    skills: ['Web Application Firewalls', 'HTTP Filtering', 'Threat Detection'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/wafintroduction',
  },

  // Security Operations
  {
    id: 'snort',
    name: 'Snort',
    description:
      'Operated Snort in sniffer, packet logger, and IDS/IPS modes, writing and testing custom detection rules against live traffic and PCAP captures.',
    category: 'Security Operations',
    difficulty: 'Medium',
    duration: '120 min',
    skills: ['Snort IDS/IPS', 'Packet Inspection', 'Detection Rule Writing', 'PCAP Analysis'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/snort',
  },
  {
    id: 'defensive-security-intro',
    name: 'Defensive Security Intro',
    description:
      'Practiced blue-team security operations workflows including SIEM alert triage, threat investigation, and blocking malicious IP indicators.',
    category: 'Security Operations',
    difficulty: 'Easy',
    duration: '20 min',
    skills: ['SOC Operations', 'SIEM Alert Triage', 'Blue Team Defense'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/defensivesecurityintro',
  },

  // Digital Forensics
  {
    id: 'dfir-an-introduction',
    name: 'DFIR: An Introduction',
    description:
      'Studied Digital Forensics and Incident Response methodology, evidence acquisition principles, artifact triage, and structured incident containment.',
    category: 'Digital Forensics',
    difficulty: 'Easy',
    duration: '90 min',
    skills: ['Digital Forensics', 'Incident Response', 'Artifact Analysis'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/introductoryroomdfirmodule',
  },

  // Linux
  {
    id: 'linux-fundamentals-part-1',
    name: 'Linux Fundamentals Part 1',
    description:
      'Practiced essential Linux shell commands, directory traversal, file search utilities, output redirection, and terminal workflows in a live environment.',
    category: 'Linux',
    difficulty: 'Info',
    duration: '20 min',
    skills: ['Linux CLI', 'Filesystem Navigation', 'Shell Operators'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/linuxfundamentalspart1',
  },

  // Cybersecurity Fundamentals
  {
    id: 'encryption-crypto-101',
    name: 'Encryption - Crypto 101',
    description:
      'Covered symmetric and asymmetric encryption, RSA key exchange, digital signatures, hashing integrity, and real-world cryptographic use cases.',
    category: 'Cybersecurity Fundamentals',
    difficulty: 'Medium',
    duration: '45 min',
    skills: ['Symmetric & Asymmetric Crypto', 'RSA', 'Hashing & Signatures'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/encryptioncrypto101',
  },
  {
    id: 'cryptography-basics',
    name: 'Cryptography Basics',
    description:
      'Mastered core cryptographic terminology, plaintext/ciphertext mechanics, modular arithmetic foundations, and classical-to-modern cipher concepts.',
    category: 'Cybersecurity Fundamentals',
    difficulty: 'Easy',
    duration: '45 min',
    skills: ['Cryptography Foundations', 'Ciphers', 'Data Confidentiality'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/cryptographybasics',
  },
  {
    id: 'metasploit-introduction',
    name: 'Metasploit: Introduction',
    description:
      'Learned the core components of the Metasploit Framework—modules, exploits, payloads, and msfconsole workflows—inside controlled lab targets.',
    category: 'Cybersecurity Fundamentals',
    difficulty: 'Easy',
    duration: '30 min',
    skills: ['Metasploit Framework', 'msfconsole', 'Exploit Modules'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/metasploitintro',
  },
  {
    id: 'offensive-security-intro',
    name: 'Offensive Security Intro',
    description:
      'Conducted a guided ethical hacking lab simulating directory brute-forcing on a test banking web app to understand offensive security thinking.',
    category: 'Cybersecurity Fundamentals',
    difficulty: 'Easy',
    duration: '15 min',
    skills: ['Ethical Hacking', 'Directory Enumeration', 'Offensive Mindset'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/offensivesecurityintro',
  },
  {
    id: 'careers-in-cyber',
    name: 'Careers in Cyber',
    description:
      'Explored core cybersecurity roles across Penetration Testing, SOC Analysis, Incident Response, and Security Engineering through practical role scenarios.',
    category: 'Cybersecurity Fundamentals',
    difficulty: 'Info',
    duration: '30 min & 10 min',
    skills: ['Security Roles', 'Blue & Red Team Pathways', 'Threat Mindset'],
    status: 'Completed',
    roomUrl: 'https://tryhackme.com/room/careersincyber',
    note: '2 completed room modules',
  },
];
