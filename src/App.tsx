import React, { useEffect, useMemo, useState } from 'react';
import {
  Printer,
  Search,
  BookMarked,
  FileText,
  HelpCircle,
  Check,
  X,
  Menu,
} from 'lucide-react';
import { unit1Data } from './data/unit1Notes';
import { unit2Data } from './data/unit2Notes';
import { unit3Data } from './data/unit3Notes';
import { unit4Data } from './data/unit4Notes';
import { SyllabusUnit, UnitId } from './types/notes';
import { TopicSection } from './components/TopicSection';
import { ExamCheatSheet } from './components/ExamCheatSheet';
import { PracticeQuizSection } from './components/PracticeQuizSection';

const ALL_UNITS: SyllabusUnit[] = [unit1Data, unit2Data, unit3Data, unit4Data];
const STORAGE_KEY = 'ba5sem_revised_topics_v1';

type WorkspaceMode = 'notes' | 'cheatsheet' | 'quiz';
type PrintScope = 'current' | 'all';

export default function App() {
  const [activeUnitId, setActiveUnitId] = useState<UnitId>('unit1');
  const [workspaceMode, setWorkspaceMode] = useState<WorkspaceMode>('notes');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [printScope, setPrintScope] = useState<PrintScope>('current');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [imgErrorMap, setImgErrorMap] = useState<Record<string, boolean>>({});
  const [revisedIds, setRevisedIds] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as Record<string, boolean>) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(revisedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [revisedIds]);

  const toggleRevised = (topicId: string) => {
    setRevisedIds((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  const totalTopicsCount = useMemo(
    () => ALL_UNITS.reduce((acc, u) => acc + u.topics.length, 0),
    []
  );

  const revisedCount = useMemo(
    () =>
      ALL_UNITS.reduce(
        (acc, u) => acc + u.topics.filter((t) => revisedIds[t.id]).length,
        0
      ),
    [revisedIds]
  );

  const activeUnit = useMemo(
    () => ALL_UNITS.find((u) => u.id === activeUnitId) ?? unit1Data,
    [activeUnitId]
  );

  const trimmedQuery = searchQuery.trim().toLowerCase();

  const searchResults = useMemo(() => {
    if (!trimmedQuery) return [];
    const matches: { unit: SyllabusUnit; topic: SyllabusUnit['topics'][number] }[] = [];
    for (const unit of ALL_UNITS) {
      for (const topic of unit.topics) {
        const haystack = [
          topic.titleHi,
          topic.titleEn,
          topic.summary,
          ...topic.keyPoints,
          ...topic.subSections.flatMap((s) => [s.heading, ...s.content, ...(s.bulletPoints ?? [])]),
        ]
          .join(' ')
          .toLowerCase();
        if (haystack.includes(trimmedQuery)) {
          matches.push({ unit, topic });
        }
      }
    }
    return matches;
  }, [trimmedQuery]);

  const triggerPdfPrint = (scope: PrintScope) => {
    setPrintScope(scope);
    setTimeout(() => {
      window.print();
    }, 120);
  };

  const handleSelectUnit = (id: UnitId) => {
    setActiveUnitId(id);
    setWorkspaceMode('notes');
    setSearchQuery('');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Brand Title */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              handleSelectUnit('unit1');
            }}
            className="text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0"
          >
            BA 5th Sem Notes
          </a>

          {/* Zone 2: 4 single-line Unit nav links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
            {[
              { id: 'unit1', label: 'Unit 1: तर्कशक्ति' },
              { id: 'unit2', label: 'Unit 2: आकृति व निर्णय' },
              { id: 'unit3', label: 'Unit 3: कंप्यूटर व ऑफिस' },
              { id: 'unit4', label: 'Unit 4: इंटरनेट व सुरक्षा' },
            ].map((nav) => {
              const isActive = activeUnitId === nav.id && workspaceMode === 'notes' && !trimmedQuery;
              return (
                <button
                  key={nav.id}
                  type="button"
                  onClick={() => handleSelectUnit(nav.id as UnitId)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'border-blue-700 text-slate-900 font-semibold'
                      : 'border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {nav.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary CTA Action */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => triggerPdfPrint('all')}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
            >
              <Printer className="w-4 h-4 shrink-0" />
              <span>PDF डाउनलोड करें</span>
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="यूनिट मेनू खोलें"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Unit Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-3 grid grid-cols-2 gap-2">
            {[
              { id: 'unit1', label: 'Unit 1: तर्कशक्ति' },
              { id: 'unit2', label: 'Unit 2: आकृति व निर्णय' },
              { id: 'unit3', label: 'Unit 3: कंप्यूटर व ऑफिस' },
              { id: 'unit4', label: 'Unit 4: इंटरनेट व सुरक्षा' },
            ].map((nav) => (
              <button
                key={nav.id}
                type="button"
                onClick={() => handleSelectUnit(nav.id as UnitId)}
                className={`px-3 py-2 text-xs font-medium rounded-lg border text-left ${
                  activeUnitId === nav.id
                    ? 'bg-blue-50 border-blue-200 text-blue-900 font-semibold'
                    : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}
              >
                {nav.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Workspace (Hidden when printing all 4 units so print output stays clean) */}
      <div className={printScope === 'all' ? 'no-print flex-1' : 'flex-1'}>
        {/* Course Sub-bar & Interactive Controls */}
        <section className="border-b border-slate-200 bg-white no-print">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4">
            {/* Mode Switcher */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setWorkspaceMode('notes')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  workspaceMode === 'notes'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <BookMarked className="w-3.5 h-3.5" />
                <span>विस्तृत नोट्स (Notes)</span>
              </button>
              <button
                type="button"
                onClick={() => setWorkspaceMode('cheatsheet')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  workspaceMode === 'cheatsheet'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>त्वरित सूत्र शीट</span>
              </button>
              <button
                type="button"
                onClick={() => setWorkspaceMode('quiz')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  workspaceMode === 'quiz'
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <HelpCircle className="w-3.5 h-3.5" />
                <span>मॉक टेस्ट (MCQ)</span>
              </button>
            </div>

            {/* Search & Progress */}
            <div className="flex flex-wrap items-center gap-3 flex-1 justify-end">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="टॉपिक खोजें (जैसे Mail Merge, Dice, CIA)..."
                  className="w-full pl-9 pr-8 py-2 text-xs sm:text-sm rounded-lg border border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-600"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="खोज साफ करें"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="text-xs text-slate-600 tabular-nums whitespace-nowrap shrink-0">
                तैयारी: <span className="font-semibold text-slate-900">{revisedCount} / {totalTopicsCount}</span> अध्याय
              </div>

              <button
                type="button"
                onClick={() => triggerPdfPrint('current')}
                className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
              >
                केवल यह यूनिट प्रिंट करें
              </button>
            </div>
          </div>
        </section>

        {/* Main Content Container */}
        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8 print-container">
          {trimmedQuery ? (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                  खोज परिणाम: "{searchQuery}" ({searchResults.length} अध्याय मिले)
                </h2>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="text-xs font-medium text-blue-700 hover:underline"
                >
                  पूरे नोट्स पर वापस जाएँ
                </button>
              </div>

              {searchResults.length === 0 ? (
                <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center space-y-2">
                  <p className="text-base font-semibold text-slate-900">कोई मेल खाने वाला अध्याय नहीं मिला</p>
                  <p className="text-sm text-slate-600">
                    कृपया सरल हिंदी या अंग्रेजी कीवर्ड आजमाएँ, जैसे: "Syllogism", "Excel", "Phishing", "रक्त संबंध", या "पासा"।
                  </p>
                </div>
              ) : (
                <div className="space-y-6">
                  {searchResults.map(({ unit, topic }) => (
                    <div key={topic.id} className="space-y-2">
                      <div className="text-xs font-medium text-slate-500 px-1">
                        {unit.unitLabel} · {unit.titleHi}
                      </div>
                      <TopicSection
                        topic={topic}
                        isRevised={!!revisedIds[topic.id]}
                        onToggleRevised={toggleRevised}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : workspaceMode === 'cheatsheet' ? (
            <ExamCheatSheet />
          ) : workspaceMode === 'quiz' ? (
            <PracticeQuizSection />
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Sticky Table of Contents (Desktop) */}
              <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-4 no-print">
                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
                  <div className="text-xs font-semibold text-slate-500">
                    {activeUnit.unitLabel} · विषय सूची (Index)
                  </div>
                  <nav className="space-y-1">
                    {activeUnit.topics.map((topic) => {
                      const done = !!revisedIds[topic.id];
                      return (
                        <a
                          key={topic.id}
                          href={`#${topic.id}`}
                          className="flex items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-xs text-slate-700 hover:bg-slate-50 hover:text-blue-700 transition-colors"
                        >
                          <span className="leading-snug">
                            <span className="font-mono tabular-nums text-slate-400 mr-1.5">
                              {topic.number}
                            </span>
                            {topic.titleHi}
                          </span>
                          {done && <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />}
                        </a>
                      );
                    })}
                  </nav>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white p-4 space-y-2.5">
                  <div className="text-xs font-semibold text-slate-900">
                    संपूर्ण पाठ्यक्रम PDF
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    एक क्लिक में चारों यूनिट्स के सभी 28 अध्यायों, तालिकाओं और चित्रों की प्रिंट-रेडी PDF बनाएँ।
                  </p>
                  <button
                    type="button"
                    onClick={() => triggerPdfPrint('all')}
                    className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 text-xs font-medium rounded-lg bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>All 4 Units PDF सेव करें</span>
                  </button>
                </div>
              </aside>

              {/* Right Content Column */}
              <div className="lg:col-span-9 space-y-8">
                {/* Unit Hero Banner */}
                <section className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
                  <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                    <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-3">
                      <div className="text-xs font-medium text-slate-500 tabular-nums">
                        <span>BA 5th Semester Co-Curricular</span>
                        <span aria-hidden="true"> · </span>
                        <span>{activeUnit.unitLabel}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{activeUnit.topics.length} अध्याय</span>
                      </div>
                      <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
                        {activeUnit.titleHi}
                      </h1>
                      <p className="text-xs font-medium text-blue-700">{activeUnit.titleEn}</p>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        {activeUnit.subtitle}
                      </p>
                    </div>

                    <div className="md:col-span-5 bg-slate-100 border-t md:border-t-0 md:border-l border-slate-200 min-h-48">
                      {!imgErrorMap[activeUnit.id] ? (
                        <img
                          src={activeUnit.heroImage}
                          alt={activeUnit.heroImageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setImgErrorMap((prev) => ({ ...prev, [activeUnit.id]: true }))
                          }
                          className="w-full h-full object-cover lg:h-full"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-blue-50 to-slate-100">
                          <span className="text-sm font-semibold text-slate-800">
                            {activeUnit.unitLabel}
                          </span>
                          <span className="text-xs text-slate-500 mt-1">
                            {activeUnit.titleEn}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </section>

                {/* Topics Stack */}
                <div className="space-y-8">
                  {activeUnit.topics.map((topic) => (
                    <TopicSection
                      key={topic.id}
                      topic={topic}
                      isRevised={!!revisedIds[topic.id]}
                      onToggleRevised={toggleRevised}
                    />
                  ))}
                </div>

                {/* Unit Pagination Footer */}
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 no-print">
                  <div className="text-xs sm:text-sm text-slate-600">
                    {activeUnit.unitLabel} समाप्त · अगली यूनिट पर जाएँ या मॉक टेस्ट हल करें
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {ALL_UNITS.map((u) => (
                      <button
                        key={u.id}
                        type="button"
                        onClick={() => handleSelectUnit(u.id)}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
                          u.id === activeUnitId
                            ? 'bg-blue-700 text-white border-blue-700'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {u.unitLabel}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Print-Only Complete 4-Unit Book Render (active when printScope === 'all') */}
      {printScope === 'all' && (
        <div className="hidden print-only print-container space-y-8 p-2">
          <div className="border-b-2 border-slate-900 pb-4 space-y-1">
            <h1 className="text-2xl font-bold text-slate-900">
              BA 5th Semester Co-Curricular: Analytic Ability and Digital Awareness
            </h1>
            <p className="text-sm text-slate-600">
              संपूर्ण परीक्षा नोट्स (Unit 1 से Unit 4 तक सभी अध्याय, सूत्र, तालिकाएँ, उदाहरण एवं आरेख)
            </p>
          </div>

          {ALL_UNITS.map((unit, uIdx) => (
            <div key={unit.id} className={uIdx > 0 ? 'print-break-before space-y-6' : 'space-y-6'}>
              <div className="rounded-xl border border-slate-300 bg-slate-50 p-5 space-y-1">
                <div className="text-xs font-semibold text-blue-800">{unit.unitLabel} · {unit.titleEn}</div>
                <h2 className="text-xl font-bold text-slate-900">{unit.titleHi}</h2>
                <p className="text-xs text-slate-600">{unit.subtitle}</p>
              </div>
              <div className="space-y-6">
                {unit.topics.map((topic) => (
                  <TopicSection
                    key={`print-${topic.id}`}
                    topic={topic}
                    isRevised={false}
                    onToggleRevised={() => {}}
                    printCompact
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Clean Minimal Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            BA 5th Semester Co-Curricular · Analytic Ability and Digital Awareness (हिंदी परीक्षा नोट्स)
          </div>
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setWorkspaceMode('cheatsheet')}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              त्वरित सूत्र शीट
            </button>
            <button
              type="button"
              onClick={() => setWorkspaceMode('quiz')}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              मॉक टेस्ट
            </button>
            <button
              type="button"
              onClick={() => triggerPdfPrint('all')}
              className="hover:text-slate-900 underline-offset-4 hover:underline"
            >
              PDF डाउनलोड
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
