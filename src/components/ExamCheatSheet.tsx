import React from 'react';

export const ExamCheatSheet: React.FC = () => {
  const sections = [
    {
      unit: 'Unit 01 · तर्कशक्ति के त्वरित सूत्र',
      items: [
        ['EJOTY मान', 'E=5, J=10, O=15, T=20, Y=25 | विपरीत अक्षर योग = 27'],
        ['दायाँ स्थान', '27 - बायाँ स्थान | समान दिशा घटेगी, विपरीत दिशा जुड़ेगी'],
        ['सिर व पैर सूत्र', '4-पैर वाले जानवर = (कुल पैर / 2) - कुल सिर'],
        ['हाथ मिलाना / उपहार', 'हाथ मिलाना = n(n-1)/2 · आपसी उपहार = n(n-1)'],
        ['असमानता प्राथमिकता', 'परिवार 1: (>, ≥, =) में ">" बॉस | परिवार 2: (<, ≤, =) में "<" बॉस'],
        ['केंद्र की ओर बैठक', 'बायाँ = घड़ी की दिशा (CW) · दायाँ = विपरीत दिशा (Anti-CW)'],
      ],
    },
    {
      unit: 'Unit 02 · आकृति, पासा एवं निर्णय सूत्र',
      items: [
        ['शीर्ष से विभाजित त्रिभुज', 'कुल त्रिभुज = n(n+1)/2 (जहाँ n = आधार के भाग)'],
        ['वर्ग के अंदर क्रॉस (X)', 'कुल त्रिभुज = 2 × छोटे भाग (जैसे 4 भाग → 8, 8 भाग → 16)'],
        ['n×n ग्रिड वर्ग व आयत', 'वर्ग = 1²+2²+...+n² | कुल आयत = (1+2+...+n)²'],
        ['मानक पासा (Standard)', 'विपरीत सतहों का योग = 7 (1↔6, 2↔5, 3↔4)'],
        ['रंगा घन काटना (n भाग)', '3 सतह=8 · 2 सतह=12(n-2) · 1 सतह=6(n-2)² · 0 सतह=(n-2)³'],
        ['Either-Or (Syllogism)', 'दोनों गलत + समान तत्व + (कुछ + कोई नहीं) या (सभी + कुछ नहीं)'],
      ],
    },
    {
      unit: 'Unit 03 · कंप्यूटर, MS Word व Excel शॉर्टकट्स',
      items: [
        ['मेमोरी इकाइयाँ', '1 Nibble = 4 Bits · 1 Byte = 8 Bits · 1 KB = 1024 Bytes'],
        ['MS Word शॉर्टकट्स', 'Find=Ctrl+F · Replace=Ctrl+H · Spell Check=F7 · Thesaurus=Shift+F7'],
        ['Word अलाइनमेंट', 'Left=Ctrl+L · Center=Ctrl+E · Right=Ctrl+R · Justify=Ctrl+J'],
        ['Excel आकार (2007+)', 'Rows = 1,048,576 · Columns = 16,384 (A से XFD)'],
        ['Excel मुख्य कुंजियाँ', 'Edit=F2 · Absolute ($)=F4 · AutoSum=Alt+= · Chart=F11 · Date=Ctrl+;'],
        ['Open Source सूट', 'LibreOffice: Writer (.odt), Calc (.ods), Impress (.odp)'],
      ],
    },
    {
      unit: 'Unit 04 · वेब सर्फिंग एवं साइबर सुरक्षा',
      items: [
        ['ई-मेल प्रोटोकॉल', 'भेजना: SMTP · प्राप्त करना: POP3 / IMAP · गुप्त कॉपी: BCC'],
        ['प्रमुख वेब ब्राउज़र', 'Netscape (1994), IE (1995), Firefox (Open Source), Chrome, Tor (अनाम)'],
        ['सर्च इंजन चरण', 'Crawling → Indexing → Ranking (Google, DuckDuckGo = Privacy)'],
        ['सूचना प्रणाली स्तर', 'TPS (दैनिक) → MIS (रिपोर्ट) → DSS (निर्णय) → ESS (शीर्ष रणनीति)'],
        ['CIA सुरक्षा मॉडल', 'C = Confidentiality (गोपनीयता), I = Integrity (अखंडता), A = Availability'],
        ['साइबर कानून व हेल्पलाइन', 'IT Act 2000 · राष्ट्रीय साइबर हेल्पलाइन = 1930 · cybercrime.gov.in'],
      ],
    },
  ];

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
          परीक्षा त्वरित सूत्र एवं शॉर्टकट शीट (Last-Minute Revision Sheet)
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          परीक्षा हॉल में जाने से पहले चारों यूनिट्स के सभी महत्वपूर्ण सूत्र, शॉर्टकट कुंजियाँ और मुख्य तथ्य एक नज़र में दोहराएँ।
        </p>

        <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {sections.map((sec) => (
            <div key={sec.unit} className="rounded-xl border border-slate-200 overflow-hidden print-avoid-break">
              <div className="bg-slate-50 border-b border-slate-200 px-4 py-3 text-sm font-semibold text-slate-900">
                {sec.unit}
              </div>
              <div className="divide-y divide-slate-200">
                {sec.items.map(([key, val]) => (
                  <div key={key} className="px-4 py-2.5 grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-3 text-xs sm:text-sm">
                    <div className="font-semibold text-slate-900">{key}</div>
                    <div className="sm:col-span-2 text-slate-700 font-mono tabular-nums">{val}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
