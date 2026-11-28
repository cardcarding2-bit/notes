import React from 'react';
import { Check, Lightbulb, BookOpen } from 'lucide-react';
import { NoteTopic } from '../types/notes';
import { InteractiveDiagram } from './InteractiveDiagrams';

interface TopicSectionProps {
  topic: NoteTopic;
  isRevised: boolean;
  onToggleRevised: (topicId: string) => void;
  printCompact?: boolean;
}

export const TopicSection: React.FC<TopicSectionProps> = ({
  topic,
  isRevised,
  onToggleRevised,
  printCompact = false,
}) => {
  return (
    <article
      id={topic.id}
      className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 space-y-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="text-xs font-medium text-slate-500 tabular-nums">
            <span>अध्याय {topic.number}</span>
            <span aria-hidden="true"> · </span>
            <span>{topic.titleEn}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {topic.number}. {topic.titleHi}
          </h3>
          <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed pt-1">
            {topic.summary}
          </p>
        </div>

        {!printCompact && (
          <button
            type="button"
            onClick={() => onToggleRevised(topic.id)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 no-print ${
              isRevised
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            <Check className={`w-3.5 h-3.5 ${isRevised ? 'text-emerald-700' : 'text-slate-400'}`} />
            <span>{isRevised ? 'पढ़ लिया (Revised)' : 'पढ़ा हुआ चिह्नित करें'}</span>
          </button>
        )}
      </div>

      {/* Key Points */}
      <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 space-y-2.5 print-avoid-break">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <BookOpen className="w-4 h-4 text-blue-700 shrink-0" />
          <span>मुख्य परीक्षा बिंदु (Key Points)</span>
        </div>
        <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
          {topic.keyPoints.map((point, idx) => (
            <li key={idx}>{point}</li>
          ))}
        </ul>
      </div>

      {/* Interactive Diagram / Visual Chart */}
      {topic.diagram && (
        <div className="pt-1">
          <InteractiveDiagram type={topic.diagram} />
        </div>
      )}

      {/* Sub-sections */}
      <div className="space-y-6">
        {topic.subSections.map((sub, sIdx) => (
          <div key={sIdx} className="space-y-3.5">
            <h4 className="text-base sm:text-lg font-semibold text-slate-900">
              {sub.heading}
            </h4>

            {sub.content.map((para, pIdx) => (
              <p key={pIdx} className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                {para}
              </p>
            ))}

            {sub.bulletPoints && sub.bulletPoints.length > 0 && (
              <ul className="space-y-2 text-sm text-slate-700 leading-relaxed list-disc pl-5">
                {sub.bulletPoints.map((bp, bIdx) => (
                  <li key={bIdx}>{bp}</li>
                ))}
              </ul>
            )}

            {sub.shortcutFormula && (
              <div className="rounded-lg bg-blue-50/70 border border-blue-200 px-4 py-3 text-xs sm:text-sm font-mono tabular-nums text-blue-950 print-avoid-break">
                {sub.shortcutFormula}
              </div>
            )}

            {sub.table && (
              <div className="overflow-x-auto rounded-xl border border-slate-200 print-avoid-break">
                {sub.table.caption && (
                  <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
                    {sub.table.caption}
                  </div>
                )}
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-slate-50 text-slate-900 border-b border-slate-200">
                      {sub.table.headers.map((header, hIdx) => (
                        <th key={hIdx} className="px-4 py-2.5 font-semibold whitespace-nowrap">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-700">
                    {sub.table.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-slate-50/60">
                        {row.map((cell, cIdx) => (
                          <td key={cIdx} className="px-4 py-2.5 align-top leading-relaxed">
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sub.example && (
              <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-5 space-y-2.5 print-avoid-break">
                <div className="text-xs font-semibold text-blue-800">
                  हल किया गया उदाहरण (Solved Exam Example)
                </div>
                <p className="text-sm font-semibold text-slate-900 leading-relaxed">
                  प्रश्न: {sub.example.question}
                </p>
                <ol className="space-y-1.5 text-sm text-slate-700 list-decimal pl-5 leading-relaxed">
                  {sub.example.solutionSteps.map((step, stIdx) => (
                    <li key={stIdx}>{step}</li>
                  ))}
                </ol>
                <div className="pt-1 text-sm font-semibold text-emerald-800">
                  उत्तर: {sub.example.answer}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Exam Tips */}
      {topic.examTips.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/60 p-4 sm:p-5 space-y-2 print-avoid-break">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-900">
            <Lightbulb className="w-4 h-4 text-amber-700 shrink-0" />
            <span>परीक्षा ट्रिक व सावधानी (Exam Tips)</span>
          </div>
          <ul className="space-y-1.5 text-xs sm:text-sm text-amber-950 leading-relaxed list-disc pl-5">
            {topic.examTips.map((tip, tIdx) => (
              <li key={tIdx}>{tip}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
};
