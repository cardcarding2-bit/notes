import React, { useState } from 'react';

export const ComputerBlockDiagram: React.FC = () => {
  const [selectedPart, setSelectedPart] = useState<'input' | 'alu' | 'cu' | 'memory' | 'output'>('alu');

  const details: Record<typeof selectedPart, { title: string; desc: string }> = {
    input: {
      title: 'इनपुट यूनिट (Input Unit)',
      desc: 'यूज़र से डेटा (Keyboard, Mouse, Scanner) लेकर उसे कंप्यूटर की बाइनरी भाषा (0 और 1) में बदलकर मेमोरी/CPU को भेजती है।',
    },
    alu: {
      title: 'ALU (Arithmetic Logic Unit)',
      desc: 'CPU का गणना केंद्र — सभी गणितीय (+, -, ×, ÷) तथा तार्किक तुलना (<, >, =, AND, OR) के कार्य यहीं होते हैं।',
    },
    cu: {
      title: 'Control Unit (CU)',
      desc: 'कंप्यूटर का प्रबंधक — इनपुट, मेमोरी, ALU और आउटपुट के बीच डेटा प्रवाह और समय का नियंत्रण करता है (स्वयं गणना नहीं करता)।',
    },
    memory: {
      title: 'मेमोरी यूनिट (Primary + Secondary)',
      desc: 'प्राथमिक मेमोरी (RAM/ROM) चालू डेटा रखती है, जबकि सहायक मेमोरी (HDD/SSD) डेटा को भविष्य के लिए स्थायी सहेजती है।',
    },
    output: {
      title: 'आउटपुट यूनिट (Output Unit)',
      desc: 'प्रोसेस किए गए बाइनरी परिणाम को मानव के समझने योग्य रूप (Monitor, Printer, Speaker) में प्रदर्शित करती है।',
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            डिजिटल कंप्यूटर का एनिमेटेड ब्लॉक आरेख (Block Diagram of Digital Computer)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            नीला प्रवाह = डेटा मार्ग (Data Flow) · डैश रेखा = नियंत्रण सिग्नल (Control Signal) · किसी भी ब्लॉक पर क्लिक करें
          </p>
        </div>
      </div>

      <svg viewBox="0 0 680 250" className="w-full h-auto max-h-64" role="img" aria-label="डिजिटल कंप्यूटर ब्लॉक आरेख">
        {/* CPU Outer Container */}
        <rect x="200" y="16" width="280" height="145" rx="10" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="6 4" />
        <text x="340" y="34" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
          CPU (Central Processing Unit)
        </text>

        {/* Input */}
        <g onClick={() => setSelectedPart('input')} className="cursor-pointer">
          <rect
            x="18"
            y="65"
            width="130"
            height="58"
            rx="8"
            fill={selectedPart === 'input' ? '#1D4ED8' : '#EFF6FF'}
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <text x="83" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill={selectedPart === 'input' ? '#FFFFFF' : '#1E3A8A'}>
            Input Unit
          </text>
          <text x="83" y="108" textAnchor="middle" fontSize="10" fill={selectedPart === 'input' ? '#DBEAFE' : '#475569'}>
            Keyboard, Mouse
          </text>
        </g>

        {/* Control Unit */}
        <g onClick={() => setSelectedPart('cu')} className="cursor-pointer">
          <rect
            x="220"
            y="46"
            width="240"
            height="42"
            rx="7"
            fill={selectedPart === 'cu' ? '#1D4ED8' : '#FFFFFF'}
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <text x="340" y="71" textAnchor="middle" fontSize="12" fontWeight="700" fill={selectedPart === 'cu' ? '#FFFFFF' : '#0F172A'}>
            Control Unit (CU) + Registers
          </text>
        </g>

        {/* ALU */}
        <g onClick={() => setSelectedPart('alu')} className="cursor-pointer">
          <rect
            x="220"
            y="102"
            width="240"
            height="44"
            rx="7"
            fill={selectedPart === 'alu' ? '#1D4ED8' : '#DBEAFE'}
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <text x="340" y="128" textAnchor="middle" fontSize="12" fontWeight="700" fill={selectedPart === 'alu' ? '#FFFFFF' : '#1E3A8A'}>
            ALU (Arithmetic & Logic Unit)
          </text>
        </g>

        {/* Memory Unit */}
        <g onClick={() => setSelectedPart('memory')} className="cursor-pointer">
          <rect
            x="210"
            y="182"
            width="260"
            height="54"
            rx="8"
            fill={selectedPart === 'memory' ? '#059669' : '#ECFDF5'}
            stroke="#059669"
            strokeWidth="1.8"
          />
          <text x="340" y="206" textAnchor="middle" fontSize="12" fontWeight="700" fill={selectedPart === 'memory' ? '#FFFFFF' : '#065F46'}>
            Memory Unit (Primary & Secondary)
          </text>
          <text x="340" y="223" textAnchor="middle" fontSize="10" fill={selectedPart === 'memory' ? '#D1FAE5' : '#047857'}>
            RAM, Cache, ROM ↔ HDD, SSD
          </text>
        </g>

        {/* Output */}
        <g onClick={() => setSelectedPart('output')} className="cursor-pointer">
          <rect
            x="532"
            y="65"
            width="130"
            height="58"
            rx="8"
            fill={selectedPart === 'output' ? '#1D4ED8' : '#EFF6FF'}
            stroke="#1D4ED8"
            strokeWidth="1.8"
          />
          <text x="597" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill={selectedPart === 'output' ? '#FFFFFF' : '#1E3A8A'}>
            Output Unit
          </text>
          <text x="597" y="108" textAnchor="middle" fontSize="10" fill={selectedPart === 'output' ? '#DBEAFE' : '#475569'}>
            Monitor, Printer
          </text>
        </g>

        {/* Animated Data Flow Lines */}
        <line x1="148" y1="94" x2="216" y2="94" stroke="#2563EB" strokeWidth="2.4" className="animate-flow" />
        <line x1="464" y1="94" x2="528" y2="94" stroke="#2563EB" strokeWidth="2.4" className="animate-flow" />
        <line x1="340" y1="146" x2="340" y2="180" stroke="#059669" strokeWidth="2.4" className="animate-flow" />
      </svg>

      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-200 p-3.5">
        <div className="text-xs font-semibold text-slate-900">{details[selectedPart].title}</div>
        <p className="text-xs text-slate-600 mt-1 leading-relaxed">{details[selectedPart].desc}</p>
      </div>
    </div>
  );
};

export const MemoryHierarchyPyramid: React.FC = () => {
  const levels = [
    { name: 'Registers (CPU अंदर)', speed: 'सबसे तेज़ (~1 ns)', size: 'कुछ KB', cost: 'सर्वाधिक', width: 'w-44', bg: 'bg-blue-700 text-white' },
    { name: 'Cache Memory (L1 / L2 / L3)', speed: 'अत्यंत तेज़', size: 'कुछ MB', cost: 'उच्च', width: 'w-60', bg: 'bg-blue-600 text-white' },
    { name: 'Primary Storage (RAM / ROM)', speed: 'तेज़', size: '4 GB – 64 GB', cost: 'मध्यम', width: 'w-76', bg: 'bg-blue-100 text-blue-950 border border-blue-300' },
    { name: 'Auxiliary / Secondary (SSD / HDD)', speed: 'धीमी (स्थायी)', size: '512 GB – कई TB', cost: 'सबसे कम/GB', width: 'w-96', bg: 'bg-slate-100 text-slate-900 border border-slate-300' },
  ];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-900">
          मेमोरी पदानुक्रम पिरामिड (Memory Hierarchy Chart)
        </h4>
        <p className="text-xs text-slate-500 mt-0.5">
          ऊपर जाने पर गति (Speed) व प्रति-बिट कीमत बढ़ती है; नीचे जाने पर भंडारण क्षमता (Capacity) बढ़ती है
        </p>
      </div>

      <div className="flex flex-col items-center gap-2 py-2">
        {levels.map((lvl) => (
          <div
            key={lvl.name}
            className={`${lvl.width} max-w-full rounded-lg px-4 py-2.5 text-center transition-transform hover:scale-[1.01] ${lvl.bg}`}
          >
            <div className="text-xs font-semibold">{lvl.name}</div>
            <div className="text-[11px] opacity-90 font-mono tabular-nums mt-0.5">
              गति: {lvl.speed} · क्षमता: {lvl.size}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const MsWordMailMergeDiagram: React.FC = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-900">
          MS Word Mail Merge कार्यप्रणाली चार्ट (3-Step Flow)
        </h4>
        <p className="text-xs text-slate-500 mt-0.5">
          Main Document और Data Source को जोड़कर सैकड़ों व्यक्तिगत पत्र एक क्लिक में बनाएँ
        </p>
      </div>

      <svg viewBox="0 0 660 150" className="w-full h-auto max-h-40" role="img" aria-label="मेल मर्ज प्रक्रिया आरेख">
        <rect x="16" y="24" width="165" height="96" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
        <text x="98" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">1. Main Document</text>
        <text x="98" y="72" textAnchor="middle" fontSize="10.5" fill="#334155">स्थायी पत्र का प्रारूप</text>
        <text x="98" y="92" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#1D4ED8">Dear «Name»,</text>

        <text x="202" y="78" textAnchor="middle" fontSize="20" fontWeight="700" fill="#475569">+</text>

        <rect x="225" y="24" width="175" height="96" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
        <text x="312" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">2. Data Source</text>
        <text x="312" y="72" textAnchor="middle" fontSize="10.5" fill="#78350F">Excel / Contacts सूची</text>
        <text x="312" y="92" textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#92400E">Amit, Priya, Neha...</text>

        <line x1="406" y1="72" x2="454" y2="72" stroke="#1D4ED8" strokeWidth="2.4" className="animate-flow" />

        <rect x="460" y="24" width="184" height="96" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
        <text x="552" y="52" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">3. Merged Output</text>
        <text x="552" y="72" textAnchor="middle" fontSize="10.5" fill="#047857">हर व्यक्ति के नाम का</text>
        <text x="552" y="90" textAnchor="middle" fontSize="10.5" fill="#047857">अलग तैयार पत्र / प्रिंट</text>
      </svg>
    </div>
  );
};

export const ExcelCellRefSimulator: React.FC = () => {
  const [refMode, setRefMode] = useState<'relative' | 'absolute'>('relative');
  const rates = [100, 200, 300];
  const taxRate = 0.18; // Stored in D1 (18%)

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            MS Excel सेल रेफरेंसिंग सिम्युलेटर (Relative vs Absolute $)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            नीचे कॉपी करने पर सूत्र कैसे बदलता है, मोड बदलकर देखें (टैक्स दर D1 = 18%)
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          <button
            type="button"
            onClick={() => setRefMode('relative')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              refMode === 'relative' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Relative (A2*D1)
          </button>
          <button
            type="button"
            onClick={() => setRefMode('absolute')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              refMode === 'absolute' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Absolute (A2*$D$1)
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs border-collapse font-mono tabular-nums">
          <thead>
            <tr className="bg-slate-100 text-slate-700">
              <th className="border border-slate-300 px-3 py-1.5 text-left">Row</th>
              <th className="border border-slate-300 px-3 py-1.5 text-left">A (मूल्य)</th>
              <th className="border border-slate-300 px-3 py-1.5 text-left">B (कॉपी किया गया सूत्र)</th>
              <th className="border border-slate-300 px-3 py-1.5 text-left">परिणाम (Output)</th>
              <th className="border border-slate-300 px-3 py-1.5 text-left">D (Tax Rate)</th>
            </tr>
          </thead>
          <tbody>
            {rates.map((val, idx) => {
              const rowNum = idx + 2;
              const dRef = refMode === 'relative' ? `D${rowNum}` : '$D$1';
              const formula = `=A${rowNum}*${dRef}`;
              const out = refMode === 'relative' && idx > 0 ? '0 (गलत — D खाली है!)' : `${(val * taxRate).toFixed(0)} ₹ (सही)`;
              return (
                <tr key={rowNum}>
                  <td className="border border-slate-200 px-3 py-1.5 bg-slate-50 font-semibold">{rowNum}</td>
                  <td className="border border-slate-200 px-3 py-1.5">{val}</td>
                  <td className="border border-slate-200 px-3 py-1.5 text-blue-700 font-semibold">{formula}</td>
                  <td
                    className={`border border-slate-200 px-3 py-1.5 font-semibold ${
                      refMode === 'relative' && idx > 0 ? 'text-red-600 bg-red-50' : 'text-emerald-700 bg-emerald-50'
                    }`}
                  >
                    {out}
                  </td>
                  <td className="border border-slate-200 px-3 py-1.5 text-slate-500">
                    {idx === 0 ? 'D1 = 18% (0.18)' : `D${rowNum} = खाली`}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export const InternetFlowDiagram: React.FC = () => {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-900">
          इंटरनेट कार्यप्रणाली: Client → DNS → TCP/IP Packets → Server (HTTPS)
        </h4>
        <p className="text-xs text-slate-500 mt-0.5">
          ब्राउज़र में URL लिखने से लेकर वेब पेज खुलने व फ़ाइल डाउनलोड होने तक का डेटा प्रवाह
        </p>
      </div>

      <svg viewBox="0 0 680 155" className="w-full h-auto max-h-44" role="img" aria-label="इंटरनेट डेटा प्रवाह आरेख">
        <rect x="16" y="34" width="135" height="76" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="83" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">1. Web Browser</text>
        <text x="83" y="84" textAnchor="middle" fontSize="10" fill="#334155">URL टाइप करना</text>
        <text x="83" y="98" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#1D4ED8">https://...</text>

        <line x1="154" y1="72" x2="200" y2="72" stroke="#2563EB" strokeWidth="2.2" className="animate-flow" />

        <rect x="204" y="34" width="135" height="76" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
        <text x="271" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">2. DNS Server</text>
        <text x="271" y="82" textAnchor="middle" fontSize="10" fill="#78350F">डोमेन → IP पता</text>
        <text x="271" y="98" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fill="#92400E">142.250.x.x</text>

        <line x1="342" y1="72" x2="388" y2="72" stroke="#2563EB" strokeWidth="2.2" className="animate-flow" />

        <rect x="392" y="34" width="135" height="76" rx="8" fill="#F8FAFC" stroke="#475569" strokeWidth="1.8" />
        <text x="459" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">3. TCP/IP Packets</text>
        <text x="459" y="82" textAnchor="middle" fontSize="10" fill="#475569">राउटर्स से सुरक्षित</text>
        <text x="459" y="98" textAnchor="middle" fontSize="10" fill="#059669">SSL/TLS Lock</text>

        <line x1="530" y1="72" x2="560" y2="72" stroke="#059669" strokeWidth="2.2" className="animate-flow" />

        <rect x="564" y="34" width="102" height="76" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
        <text x="615" y="66" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">4. Server</text>
        <text x="615" y="84" textAnchor="middle" fontSize="10" fill="#047857">Web Page व</text>
        <text x="615" y="98" textAnchor="middle" fontSize="10" fill="#047857">Download</text>
      </svg>
    </div>
  );
};

export const CiaTriadDiagram: React.FC = () => {
  const [pillar, setPillar] = useState<'C' | 'I' | 'A'>('C');

  const info: Record<'C' | 'I' | 'A', { title: string; meaning: string; tools: string }> = {
    C: {
      title: 'C — Confidentiality (गोपनीयता)',
      meaning: 'संवेदनशील डेटा केवल अधिकृत (Authorized) व्यक्तियों तक सीमित रहे; अनधिकृत व्यक्ति इसे पढ़ न सके।',
      tools: 'उपाय: Encryption, Strong Password, 2-Factor Authentication (2FA)',
    },
    I: {
      title: 'I — Integrity (अखंडता एवं शुद्धता)',
      meaning: 'डेटा संग्रहण या ट्रांसफर के दौरान किसी अनधिकृत बदलाव, छेड़छाड़ या भ्रष्टाचार से मुक्त व सटीक रहे।',
      tools: 'उपाय: Digital Signatures, Hashing (SHA-256), File Permissions',
    },
    A: {
      title: 'A — Availability (उपलब्धता)',
      meaning: 'अधिकृत यूज़र को जब भी आवश्यकता हो, सिस्टम, नेटवर्क और डेटा बिना किसी रुकावट के उपलब्ध रहें।',
      tools: 'उपाय: Regular Backups, UPS, Firewall, Anti-DDoS Protection',
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="mb-4">
        <h4 className="text-sm font-semibold text-slate-900">
          सूचना सुरक्षा का CIA मॉडल (CIA Triad Interactive Explorer)
        </h4>
        <p className="text-xs text-slate-500 mt-0.5">
          त्रिभुज के किसी भी कोने (C, I, या A) पर क्लिक करके उसका अर्थ और सुरक्षा उपाय पढ़ें
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 200" className="w-full h-48" role="img" aria-label="CIA सुरक्षा त्रिभुज">
          <polygon points="160,28 52,172 268,172" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2.2" />
          <text x="160" y="125" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
            Information Security
          </text>

          <g onClick={() => setPillar('C')} className="cursor-pointer">
            <circle cx="160" cy="28" r="22" fill={pillar === 'C' ? '#1D4ED8' : '#EFF6FF'} stroke="#1D4ED8" strokeWidth="2" />
            <text x="160" y="33" textAnchor="middle" fontSize="14" fontWeight="700" fill={pillar === 'C' ? '#FFFFFF' : '#1E3A8A'}>C</text>
          </g>

          <g onClick={() => setPillar('I')} className="cursor-pointer">
            <circle cx="52" cy="172" r="22" fill={pillar === 'I' ? '#059669' : '#ECFDF5'} stroke="#059669" strokeWidth="2" />
            <text x="52" y="177" textAnchor="middle" fontSize="14" fontWeight="700" fill={pillar === 'I' ? '#FFFFFF' : '#065F46'}>I</text>
          </g>

          <g onClick={() => setPillar('A')} className="cursor-pointer">
            <circle cx="268" cy="172" r="22" fill={pillar === 'A' ? '#D97706' : '#FEF3C7'} stroke="#D97706" strokeWidth="2" />
            <text x="268" y="177" textAnchor="middle" fontSize="14" fontWeight="700" fill={pillar === 'A' ? '#FFFFFF' : '#92400E'}>A</text>
          </g>
        </svg>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">{info[pillar].title}</div>
          <p className="text-xs text-slate-600 leading-relaxed">{info[pillar].meaning}</p>
          <div className="text-xs font-medium text-blue-700 pt-1">{info[pillar].tools}</div>
        </div>
      </div>
    </div>
  );
};

export const CyberThreatInspector: React.FC = () => {
  const [view, setView] = useState<'phish' | 'legit'>('phish');

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            फ़िशिंग (Phishing) बनाम सुरक्षित वेबसाइट पहचान चार्ट
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            नकली लिंक और असली लिंक के बीच अंतर पहचानने का अभ्यास करें
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          <button
            type="button"
            onClick={() => setView('phish')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              view === 'phish' ? 'bg-white text-red-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            फ़िशिंग (खतरनाक)
          </button>
          <button
            type="button"
            onClick={() => setView('legit')}
            className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              view === 'legit' ? 'bg-white text-emerald-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            असली (सुरक्षित)
          </button>
        </div>
      </div>

      {view === 'phish' ? (
        <div className="rounded-lg border border-red-200 bg-red-50/70 p-4 space-y-2">
          <div className="font-mono text-xs text-red-800 bg-white border border-red-200 rounded px-3 py-2">
            http://sbi-kyc-update-alert.xyz/login-otp
          </div>
          <p className="text-xs text-red-900 leading-relaxed">
            चेतावनी संकेत: (1) `https` के बजाय असुरक्षित `http`, (2) गलत डोमेन नाम (`.xyz`), (3) तुरंत KYC ब्लॉक होने की धमकी व OTP की माँग — यह स्पष्ट रूप से फ़िशिंग हमला है।
          </p>
        </div>
      ) : (
        <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-4 space-y-2">
          <div className="font-mono text-xs text-emerald-900 bg-white border border-emerald-200 rounded px-3 py-2">
            https://www.onlinesbi.sbi/
          </div>
          <p className="text-xs text-emerald-900 leading-relaxed">
            सुरक्षा संकेत: (1) एन्क्रिप्टेड `https://` व पैडलॉक चिह्न, (2) आधिकारिक सत्यापित डोमेन, (3) बैंक कभी ई-मेल/SMS लिंक पर PIN या OTP नहीं माँगता।
          </p>
        </div>
      )}
    </div>
  );
};
