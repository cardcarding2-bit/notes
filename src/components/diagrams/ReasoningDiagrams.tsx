import React, { useState } from 'react';
import { motion } from 'motion/react';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
const EJOTY = new Set(['E', 'J', 'O', 'T', 'Y']);

export const AlphabetEjotyDiagram: React.FC = () => {
  const [selectedIdx, setSelectedIdx] = useState<number>(4); // E = index 4 (5th letter)
  const letter = LETTERS[selectedIdx];
  const forwardPos = selectedIdx + 1;
  const reversePos = 27 - forwardPos;
  const oppositeLetter = LETTERS[26 - forwardPos];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            इंटरैक्टिव वर्णमाला एवं विपरीत अक्षर चार्ट (EJOTY Explorer)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            किसी भी अक्षर पर क्लिक करके उसका सीधा मान, दायाँ मान और विपरीत अक्षर देखें
          </p>
        </div>
        <div className="text-xs font-mono tabular-nums text-blue-700 bg-blue-50 border border-blue-200 rounded-lg px-3 py-1.5">
          {letter} : बाएँ से {forwardPos} · दाएँ से {reversePos} · विपरीत ↔ {oppositeLetter} ({forwardPos}+{reversePos}=27)
        </div>
      </div>

      <div className="grid grid-cols-13 gap-1.5 sm:grid-cols-13">
        {LETTERS.map((ch, idx) => {
          const isSelected = idx === selectedIdx;
          const isEjoty = EJOTY.has(ch);
          const isOpposite = idx === 25 - selectedIdx;
          return (
            <button
              key={ch}
              type="button"
              onClick={() => setSelectedIdx(idx)}
              className={`flex flex-col items-center justify-center rounded-md py-1.5 px-1 border text-center transition-colors ${
                isSelected
                  ? 'bg-blue-700 text-white border-blue-700 font-semibold'
                  : isOpposite
                    ? 'bg-amber-50 text-amber-900 border-amber-300 font-semibold'
                    : isEjoty
                      ? 'bg-slate-100 text-slate-900 border-slate-300 font-medium'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="text-xs leading-none">{ch}</span>
              <span
                className={`text-[10px] font-mono tabular-nums mt-1 leading-none ${
                  isSelected ? 'text-blue-100' : 'text-slate-500'
                }`}
              >
                {idx + 1}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-4 text-xs text-slate-600">
        <span>नीला = चयनित अक्षर ({letter})</span>
        <span aria-hidden="true">·</span>
        <span>एम्बर = विपरीत अक्षर ({oppositeLetter})</span>
        <span aria-hidden="true">·</span>
        <span>ग्रे = EJOTY (5, 10, 15, 20, 25)</span>
      </div>
    </div>
  );
};

export const BloodRelationTreeDiagram: React.FC = () => {
  const [highlightGen, setHighlightGen] = useState<'all' | 'p2' | 'p1' | 'g0' | 'm1'>('all');

  const activeOpacity = (gen: string) =>
    highlightGen === 'all' || highlightGen === gen ? 1 : 0.28;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            पीढ़ी-दर-पीढ़ी वंश वृक्ष आरेख (Family Tree & Symbols)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            □ पुरुष (+) · ○ महिला (-) · = विवाहित जोड़ा · — भाई-बहन
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          {[
            { id: 'all', label: 'सभी पीढ़ियाँ' },
            { id: 'p2', label: '+2 दादा/नाना' },
            { id: 'p1', label: '+1 माता/पिता' },
            { id: 'g0', label: '0 स्वयं/बहन' },
            { id: 'm1', label: '-1 संतान' },
          ].map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setHighlightGen(btn.id as typeof highlightGen)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                highlightGen === btn.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 680 265" className="w-full h-auto max-h-72" role="img" aria-label="रक्त संबंध पीढ़ी वृक्ष आरेख">
        {/* Generation +2 */}
        <g style={{ opacity: activeOpacity('p2'), transition: 'opacity 200ms ease' }}>
          <rect x="220" y="12" width="100" height="36" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="270" y="34" textAnchor="middle" fontSize="12" fill="#0F172A" fontWeight="600">□ दादा (+2)</text>
          <text x="340" y="34" textAnchor="middle" fontSize="14" fill="#1D4ED8" fontWeight="700">=</text>
          <rect x="360" y="12" width="100" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="410" y="34" textAnchor="middle" fontSize="12" fill="#0F172A" fontWeight="600">○ दादी (+2)</text>
        </g>

        {/* Connector +2 to +1 */}
        <line x1="340" y1="38" x2="340" y2="78" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="210" y1="78" x2="430" y2="78" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="210" y1="78" x2="210" y2="92" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="430" y1="78" x2="430" y2="92" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Generation +1 */}
        <g style={{ opacity: activeOpacity('p1'), transition: 'opacity 200ms ease' }}>
          <rect x="155" y="92" width="110" height="36" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
          <text x="210" y="114" textAnchor="middle" fontSize="12" fill="#0F172A" fontWeight="600">□ पिता (+1)</text>
          <text x="285" y="114" textAnchor="middle" fontSize="14" fill="#1D4ED8" fontWeight="700">=</text>
          <rect x="305" y="92" width="100" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="355" y="114" textAnchor="middle" fontSize="12" fill="#0F172A" fontWeight="600">○ माता (+1)</text>
          <rect x="425" y="92" width="110" height="36" rx="6" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <text x="480" y="114" textAnchor="middle" fontSize="12" fill="#334155">□ चाचा / ताऊ (+1)</text>
        </g>

        {/* Connector +1 to 0 */}
        <line x1="285" y1="118" x2="285" y2="152" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="170" y1="152" x2="400" y2="152" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="170" y1="152" x2="170" y2="164" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="400" y1="152" x2="400" y2="164" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Generation 0 */}
        <g style={{ opacity: activeOpacity('g0'), transition: 'opacity 200ms ease' }}>
          <rect x="115" y="164" width="110" height="36" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <text x="170" y="186" textAnchor="middle" fontSize="12" fill="#1E3A8A" fontWeight="700">□ स्वयं (0)</text>
          <rect x="345" y="164" width="110" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
          <text x="400" y="186" textAnchor="middle" fontSize="12" fill="#0F172A" fontWeight="600">○ बहन (0)</text>
        </g>

        {/* Connector 0 to -1 */}
        <line x1="170" y1="200" x2="170" y2="222" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Generation -1 */}
        <g style={{ opacity: activeOpacity('m1'), transition: 'opacity 200ms ease' }}>
          <rect x="95" y="222" width="150" height="34" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
          <text x="170" y="243" textAnchor="middle" fontSize="12" fill="#065F46" fontWeight="600">पुत्र / पुत्री (-1)</text>
          <rect x="330" y="222" width="140" height="34" rx="6" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.5" />
          <text x="400" y="243" textAnchor="middle" fontSize="12" fill="#334155">भांजा / भांजी (-1)</text>
          <line x1="400" y1="200" x2="400" y2="222" stroke="#94A3B8" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
};

export const VennDiagramExplorer: React.FC = () => {
  const [mode, setMode] = useState<'all' | 'some' | 'none' | 'three'>('all');

  const descriptions: Record<typeof mode, { title: string; example: string }> = {
    all: {
      title: 'पूर्ण समावेशन (All A are B)',
      example: 'उदाहरण: सभी आम (A), फल (B) हैं। (A पूरी तरह B के अंदर)',
    },
    some: {
      title: 'आंशिक संबंध (Some A are B)',
      example: 'उदाहरण: कुछ शिक्षक (A), लेखक (B) हैं। (मध्य भाग उभयनिष्ठ)',
    },
    none: {
      title: 'कोई संबंध नहीं (No A is B)',
      example: 'उदाहरण: कुत्ता (A) और मेज (B) पूरी तरह अलग वर्ग हैं।',
    },
    three: {
      title: '3-वर्ग मिश्रित संबंध (माता, महिला, डॉक्टर)',
      example: 'सभी माताएँ महिला हैं; कुछ महिलाएँ और माताएँ डॉक्टर हैं।',
    },
  };

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            तार्किक वेन आरेख विज़ुअलाइज़र (Logical Venn Modes)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">{descriptions[mode].example}</p>
        </div>
        <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          {[
            { id: 'all', label: 'सभी (All)' },
            { id: 'some', label: 'कुछ (Some)' },
            { id: 'none', label: 'कोई नहीं (No)' },
            { id: 'three', label: '3-वर्ग मिश्रित' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id as typeof mode)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                mode === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 560 185" className="w-full h-auto max-h-48" role="img" aria-label="वेन आरेख प्रदर्शन">
        {mode === 'all' && (
          <g>
            <circle cx="280" cy="92" r="76" fill="#DBEAFE" fillOpacity="0.6" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="280" cy="105" r="42" fill="#2563EB" fillOpacity="0.25" stroke="#1E40AF" strokeWidth="2" />
            <text x="280" y="42" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1E3A8A">फल (B)</text>
            <text x="280" y="110" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0F172A">आम (A)</text>
          </g>
        )}
        {mode === 'some' && (
          <g>
            <circle cx="235" cy="92" r="64" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="325" cy="92" r="64" fill="#FEF3C7" fillOpacity="0.65" stroke="#D97706" strokeWidth="2" />
            <text x="195" y="96" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1E3A8A">शिक्षक</text>
            <text x="365" y="96" textAnchor="middle" fontSize="13" fontWeight="600" fill="#92400E">लेखक</text>
            <text x="280" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0F172A">दोनों</text>
          </g>
        )}
        {mode === 'none' && (
          <g>
            <circle cx="190" cy="92" r="60" fill="#DBEAFE" fillOpacity="0.6" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="370" cy="92" r="60" fill="#ECFDF5" fillOpacity="0.6" stroke="#059669" strokeWidth="2" />
            <text x="190" y="96" textAnchor="middle" fontSize="13" fontWeight="600" fill="#1E3A8A">कुत्ता (A)</text>
            <text x="370" y="96" textAnchor="middle" fontSize="13" fontWeight="600" fill="#065F46">मेज (B)</text>
          </g>
        )}
        {mode === 'three' && (
          <g>
            <circle cx="240" cy="92" r="72" fill="#DBEAFE" fillOpacity="0.5" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="228" cy="104" r="38" fill="#93C5FD" fillOpacity="0.6" stroke="#1E40AF" strokeWidth="2" />
            <circle cx="330" cy="96" r="56" fill="#FEF3C7" fillOpacity="0.55" stroke="#D97706" strokeWidth="2" />
            <text x="200" y="42" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A">महिलाएँ</text>
            <text x="220" y="108" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">माताएँ</text>
            <text x="348" y="100" textAnchor="middle" fontSize="12" fontWeight="600" fill="#92400E">डॉक्टर</text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const SeatingArrangementDiagram: React.FC = () => {
  const [facingCenter, setFacingCenter] = useState(true);
  const seats = ['A', 'B', 'C', 'D', 'E', 'F'];

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            वृत्ताकार बैठक व्यवस्था दिशा मार्गदर्शक (Circular Seating Left/Right)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {facingCenter
              ? 'केंद्र की ओर मुख: बायाँ = घड़ी की दिशा (Clockwise) · दायाँ = घड़ी की विपरीत दिशा'
              : 'केंद्र से बाहर मुख: बायाँ = घड़ी की विपरीत दिशा · दायाँ = घड़ी की दिशा (Clockwise)'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setFacingCenter((v) => !v)}
          className="px-3 py-1.5 text-xs font-medium rounded-lg border border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100 transition-colors whitespace-nowrap shrink-0 no-print"
        >
          {facingCenter ? 'दिशा बदलें: बाहर की ओर मुख करें' : 'दिशा बदलें: केंद्र की ओर मुख करें'}
        </button>
      </div>

      <svg viewBox="0 0 560 215" className="w-full h-auto max-h-56" role="img" aria-label="वृत्ताकार बैठक व्यवस्था आरेख">
        <circle cx="280" cy="108" r="68" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="2" />
        <text x="280" y="112" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">
          {facingCenter ? 'केंद्र की ओर मुख' : 'केंद्र से बाहर मुख'}
        </text>

        {/* Left / Right curved directional hints around A (bottom seat) */}
        <path d="M 225 182 Q 195 162 192 135" fill="none" stroke="#059669" strokeWidth="2" strokeDasharray="4 3" />
        <text x="150" y="170" fontSize="11" fontWeight="600" fill="#059669">
          {facingCenter ? '← बायाँ (Clockwise)' : '← दायाँ (Clockwise)'}
        </text>

        <path d="M 335 182 Q 365 162 368 135" fill="none" stroke="#D97706" strokeWidth="2" strokeDasharray="4 3" />
        <text x="372" y="170" fontSize="11" fontWeight="600" fill="#B45309">
          {facingCenter ? 'दायाँ (Anti-CW) →' : 'बायाँ (Anti-CW) →'}
        </text>

        {seats.map((label, idx) => {
          const angle = ((idx * 60 - 90) * Math.PI) / 180;
          const x = 280 + Math.cos(angle) * 84;
          const y = 108 + Math.sin(angle) * 84;
          const isFocus = label === 'D';
          return (
            <g key={label}>
              <circle
                cx={x}
                cy={y}
                r="16"
                fill={isFocus ? '#1D4ED8' : '#FFFFFF'}
                stroke={isFocus ? '#1D4ED8' : '#475569'}
                strokeWidth="1.5"
              />
              <text
                x={x}
                y={y + 4}
                textAnchor="middle"
                fontSize="12"
                fontWeight="700"
                fill={isFocus ? '#FFFFFF' : '#0F172A'}
              >
                {label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};

export const SyllogismVennVisualizer: React.FC = () => {
  const [caseType, setCaseType] = useState<'chain' | 'some-no' | 'either'>('chain');

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            न्याय निगमन (Syllogism) वेन आरेख मॉडल
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            {caseType === 'chain'
              ? 'सभी कलम (A) किताबें (B) हैं, सभी किताबें (B) मेज (C) हैं → सभी A, C हैं।'
              : caseType === 'some-no'
                ? 'कुछ A, B हैं और कोई B, C नहीं है → कुछ A, C नहीं हैं (निश्चित)।'
                : 'यदि A और C के बीच कोई सीधा संबंध नहीं है, तो "कुछ A, C हैं" + "कोई A, C नहीं है" = या तो I या II।'}
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          {[
            { id: 'chain', label: 'सभी-सभी श्रृंखला' },
            { id: 'some-no', label: 'कुछ + कोई नहीं' },
            { id: 'either', label: 'या तो I या II' },
          ].map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setCaseType(b.id as typeof caseType)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                caseType === b.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 560 180" className="w-full h-auto max-h-48" role="img" aria-label="न्याय निगमन वेन आरेख">
        {caseType === 'chain' && (
          <g>
            <circle cx="280" cy="90" r="80" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
            <circle cx="280" cy="98" r="54" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
            <circle cx="280" cy="108" r="28" fill="#93C5FD" stroke="#1E40AF" strokeWidth="1.8" />
            <text x="280" y="30" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E3A8A">मेज (C)</text>
            <text x="280" y="64" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E40AF">किताबें (B)</text>
            <text x="280" y="112" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0F172A">कलम (A)</text>
          </g>
        )}
        {caseType === 'some-no' && (
          <g>
            <circle cx="170" cy="90" r="56" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="245" cy="90" r="56" fill="#FEF3C7" fillOpacity="0.6" stroke="#D97706" strokeWidth="2" />
            <circle cx="405" cy="90" r="56" fill="#FEE2E2" fillOpacity="0.6" stroke="#DC2626" strokeWidth="2" />
            <line x1="305" y1="90" x2="345" y2="90" stroke="#DC2626" strokeWidth="2.5" />
            <text x="325" y="82" textAnchor="middle" fontSize="14" fontWeight="700" fill="#DC2626">×</text>
            <text x="150" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">A</text>
            <text x="255" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#92400E">B</text>
            <text x="405" y="94" textAnchor="middle" fontSize="13" fontWeight="700" fill="#991B1B">C</text>
          </g>
        )}
        {caseType === 'either' && (
          <g>
            <circle cx="175" cy="90" r="52" fill="#DBEAFE" fillOpacity="0.65" stroke="#1D4ED8" strokeWidth="2" />
            <circle cx="245" cy="90" r="52" fill="#E2E8F0" fillOpacity="0.6" stroke="#475569" strokeWidth="2" />
            <circle cx="385" cy="90" r="52" fill="#ECFDF5" fillOpacity="0.65" stroke="#059669" strokeWidth="2" strokeDasharray="5 3" />
            <text x="170" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">A</text>
            <text x="255" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">B</text>
            <text x="385" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#065F46">C (अनिश्चित)</text>
          </g>
        )}
      </svg>
    </div>
  );
};

export const FigureCountingVisualizer: React.FC = () => {
  const [parts, setParts] = useState<number>(4);
  const totalTriangles = (parts * (parts + 1)) / 2;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            त्रिभुज गणना सूत्र सिम्युलेटर: n(n + 1) / 2
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            आधार के भाग (n) बदलें और देखें कुल त्रिभुज कैसे तुरंत निकलते हैं
          </p>
        </div>
        <div className="flex items-center gap-3 no-print">
          <label className="text-xs font-medium text-slate-700">
            आधार के भाग (n): <span className="font-mono tabular-nums font-bold text-blue-700">{parts}</span>
          </label>
          <input
            type="range"
            min={1}
            max={6}
            value={parts}
            onChange={(e) => setParts(Number(e.target.value))}
            className="w-28 accent-blue-700"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 180" className="w-full h-40" role="img" aria-label="त्रिभुज गणना आरेख">
          <polygon points="160,18 30,155 290,155" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
          {Array.from({ length: parts - 1 }).map((_, i) => {
            const bx = 30 + ((260 / parts) * (i + 1));
            return (
              <line key={i} x1="160" y1="18" x2={bx} y2="155" stroke="#2563EB" strokeWidth="1.6" />
            );
          })}
          {Array.from({ length: parts }).map((_, i) => {
            const cx = 30 + (260 / parts) * (i + 0.5);
            return (
              <text key={i} x={cx} y="142" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
                {i + 1}
              </text>
            );
          })}
        </svg>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
          <div className="text-xs text-slate-500">त्वरित गणना</div>
          <div className="font-mono tabular-nums text-sm text-slate-800">
            योग = {Array.from({ length: parts }, (_, i) => i + 1).join(' + ')} ={' '}
            <span className="font-bold text-blue-700">{totalTriangles}</span>
          </div>
          <div className="font-mono tabular-nums text-xs text-slate-600">
            सूत्र: {parts} × ({parts} + 1) / 2 = {totalTriangles} कुल त्रिभुज
          </div>
        </div>
      </div>
    </div>
  );
};

export const CubeDiceSimulator: React.FC = () => {
  const [topVal, setTopVal] = useState<number>(1);
  const oppositeVal = 7 - topVal;

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            मानक पासा (Standard Dice) एवं खुला पासा (Open Net)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            ऊपरी अंक चुनें — मानक पासे में विपरीत फलकों का योग हमेशा 7 होता है
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setTopVal(num)}
              className={`w-7 h-7 text-xs font-mono tabular-nums font-semibold rounded-md transition-colors ${
                topVal === num ? 'bg-blue-700 text-white' : 'text-slate-700 hover:bg-white'
              }`}
            >
              {num}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        <svg viewBox="0 0 320 175" className="w-full h-44" role="img" aria-label="खुला पासा नेट आरेख">
          {/* Standard Cross Net: 1-2-3-4 vertical, 5 left, 6 right */}
          {[
            { x: 130, y: 12, val: 1 },
            { x: 130, y: 52, val: 2 },
            { x: 130, y: 92, val: 6 },
            { x: 130, y: 132, val: 5 },
            { x: 90, y: 52, val: 3 },
            { x: 170, y: 52, val: 4 },
          ].map((cell) => {
            const isTop = cell.val === topVal;
            const isOpp = cell.val === oppositeVal;
            return (
              <g key={cell.val}>
                <rect
                  x={cell.x}
                  y={cell.y}
                  width="38"
                  height="38"
                  rx="4"
                  fill={isTop ? '#1D4ED8' : isOpp ? '#FEF3C7' : '#F8FAFC'}
                  stroke={isTop ? '#1E3A8A' : isOpp ? '#D97706' : '#94A3B8'}
                  strokeWidth="1.6"
                />
                <text
                  x={cell.x + 19}
                  y={cell.y + 24}
                  textAnchor="middle"
                  fontSize="14"
                  fontWeight="700"
                  fill={isTop ? '#FFFFFF' : isOpp ? '#92400E' : '#0F172A'}
                >
                  {cell.val}
                </text>
              </g>
            );
          })}
          <text x="250" y="80" fontSize="11" fill="#475569">खुले पासे में</text>
          <text x="250" y="96" fontSize="11" fill="#475569">1 ↔ 6 (Alternate)</text>
          <text x="250" y="112" fontSize="11" fill="#475569">2 ↔ 5 (Alternate)</text>
          <text x="250" y="128" fontSize="11" fill="#475569">3 ↔ 4 (बायाँ-दायाँ)</text>
        </svg>

        <div className="rounded-lg bg-slate-50 border border-slate-200 p-4 space-y-2">
          <div className="text-sm font-semibold text-slate-900">
            ऊपरी सतह: <span className="font-mono text-blue-700">{topVal}</span> → विपरीत सतह:{' '}
            <span className="font-mono text-amber-700">{oppositeVal}</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            मानक पासा नियम: {topVal} + {oppositeVal} = 7। खुले पासे में एक सीधी पंक्ति में एक छोड़कर अगला फलक विपरीत होता है।
          </p>
        </div>
      </div>
    </div>
  );
};

export const PaperFoldingVisualizer: React.FC = () => {
  const [step, setStep] = useState<1 | 2 | 3>(3);

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 print-avoid-break">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
        <div>
          <h4 className="text-sm font-semibold text-slate-900">
            कागज मोड़ना एवं काटना (Step-by-Step Unfolding Symmetry)
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            चरण चुनकर देखें कि एक कोने का कट खुलने पर कैसे 4 सममित आकृतियाँ बनाता है
          </p>
        </div>
        <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg no-print">
          {[
            { s: 1, label: 'चरण 1: दो बार मोड़ + कट' },
            { s: 2, label: 'चरण 2: आधा खोलें' },
            { s: 3, label: 'चरण 3: पूरा कागज' },
          ].map((item) => (
            <button
              key={item.s}
              type="button"
              onClick={() => setStep(item.s as 1 | 2 | 3)}
              className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                step === item.s ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <motion.svg
        key={step}
        initial={{ opacity: 0.7, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        viewBox="0 0 560 170"
        className="w-full h-44"
        role="img"
        aria-label="कागज काटने व खोलने का आरेख"
      >
        {/* Box 1: Folded quadrant */}
        <rect x="40" y="25" width="110" height="110" fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="4 3" />
        <rect x="95" y="80" width="55" height="55" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
        <circle cx="122" cy="108" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
        <text x="95" y="155" textAnchor="middle" fontSize="11" fill="#475569">1. चौथाई मोड़ + कट</text>

        {/* Arrow */}
        <text x="190" y="86" fontSize="18" fill="#64748B">→</text>

        {/* Box 2: Half unfolded */}
        <g style={{ opacity: step >= 2 ? 1 : 0.25 }}>
          <rect x="225" y="25" width="110" height="110" fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="4 3" />
          <rect x="225" y="80" width="110" height="55" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="280" y1="80" x2="280" y2="135" stroke="#1D4ED8" strokeDasharray="3 3" />
          <circle cx="252" cy="108" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="308" cy="108" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="280" y="155" textAnchor="middle" fontSize="11" fill="#475569">2. क्षैतिज खोलने पर (2 छेद)</text>
        </g>

        <text x="375" y="86" fontSize="18" fill="#64748B">→</text>

        {/* Box 3: Full unfolded */}
        <g style={{ opacity: step >= 3 ? 1 : 0.25 }}>
          <rect x="410" y="25" width="110" height="110" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
          <line x1="465" y1="25" x2="465" y2="135" stroke="#60A5FA" strokeDasharray="3 3" />
          <line x1="410" y1="80" x2="520" y2="80" stroke="#60A5FA" strokeDasharray="3 3" />
          <circle cx="438" cy="52" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="492" cy="52" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="438" cy="108" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <circle cx="492" cy="108" r="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="465" y="155" textAnchor="middle" fontSize="11" fill="#475569">3. पूर्ण कागज (4 सममित छेद)</text>
        </g>
      </motion.svg>
    </div>
  );
};
