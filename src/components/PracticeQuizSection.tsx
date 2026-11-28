import React, { useState } from 'react';
import { RotateCcw, CheckCircle2, XCircle } from 'lucide-react';
import { practiceQuizQuestions } from '../data/practiceQuiz';
import { UnitId } from '../types/notes';

export const PracticeQuizSection: React.FC = () => {
  const [unitFilter, setUnitFilter] = useState<'all' | UnitId>('all');
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const filteredQuestions =
    unitFilter === 'all'
      ? practiceQuizQuestions
      : practiceQuizQuestions.filter((q) => q.unitId === unitFilter);

  const answeredCount = filteredQuestions.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = filteredQuestions.filter(
    (q) => answers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200 pb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              परीक्षा अभ्यास प्रश्नोत्तरी (MCQ Practice Test)
            </h2>
            <p className="text-sm text-slate-600 mt-1">
              सही विकल्प चुनें और तुरंत हिंदी व्याख्या के साथ अपना उत्तर जाँचें।
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <div className="text-xs font-mono tabular-nums text-slate-700 bg-slate-100 rounded-lg px-3 py-2">
              स्कोर: {correctCount} / {filteredQuestions.length} (हल किए: {answeredCount})
            </div>
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>रीसेट करें</span>
            </button>
          </div>
        </div>

        {/* Unit Filter Tabs */}
        <div className="mt-5 flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg w-fit">
          {[
            { id: 'all', label: 'सभी यूनिट्स (12)' },
            { id: 'unit1', label: 'Unit 1' },
            { id: 'unit2', label: 'Unit 2' },
            { id: 'unit3', label: 'Unit 3' },
            { id: 'unit4', label: 'Unit 4' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setUnitFilter(tab.id as 'all' | UnitId)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                unitFilter === tab.id
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Questions */}
        <div className="mt-6 space-y-5">
          {filteredQuestions.map((q, qIdx) => {
            const chosen = answers[q.id];
            const isAnswered = chosen !== undefined;
            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 bg-slate-50/50 p-5 space-y-3"
              >
                <div className="text-xs font-medium text-slate-500">
                  प्रश्न {qIdx + 1} · {q.unitId.toUpperCase()}
                </div>
                <p className="text-sm sm:text-[15px] font-semibold text-slate-900 leading-relaxed">
                  {q.question}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = chosen === optIdx;
                    const isCorrect = q.correctIndex === optIdx;

                    let styleClass =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-50';
                    if (isAnswered) {
                      if (isCorrect) {
                        styleClass =
                          'border-emerald-300 bg-emerald-50 text-emerald-950 font-semibold';
                      } else if (isSelected && !isCorrect) {
                        styleClass = 'border-red-300 bg-red-50 text-red-900';
                      } else {
                        styleClass = 'border-slate-200 bg-white text-slate-500 opacity-75';
                      }
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                        }
                        className={`flex items-center justify-between gap-2 text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border transition-colors ${styleClass}`}
                      >
                        <span>{opt}</span>
                        {isAnswered && isCorrect && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <XCircle className="w-4 h-4 text-red-600 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {isAnswered && (
                  <div className="rounded-lg border border-blue-200 bg-blue-50/60 px-4 py-3 text-xs sm:text-sm text-slate-800 leading-relaxed">
                    <span className="font-semibold text-blue-900">व्याख्या: </span>
                    {q.explanation}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
