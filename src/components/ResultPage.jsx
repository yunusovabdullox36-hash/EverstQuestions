import React from 'react'
import { questions, levels } from '../data/questions'

const ResultPage = ({ level, answers, onHome }) => {
  const qs = questions[level]
  const levelLabel = levels.find((l) => l.id === level)?.label
  const score = answers.filter((a, i) => a === qs[i].correct).length
  const pct = Math.round((score / qs.length) * 100)

  const verdict =
    score === qs.length ? "🎉 Mukammal!"
    : score >= qs.length / 2 ? "👍 Yaxshi natija"
    : "📚 Ko'proq mashq kerak"

  return (
    <div className="flex flex-col items-center gap-6 w-full animate-fadeUp">
      <div className="flex flex-col items-center gap-1">
        <img src="/logo.png" alt="shjkh" className="w-30 h-auto" />
      </div>

      <div className="w-full max-w-md border border-white/12 rounded-xl p-7">
        <p className="font-mono text-[10px] tracking-[3px] text-white/40 uppercase mb-4">
          Test natijalari — {levelLabel}
        </p>

        <div className="flex items-end gap-2 mb-1">
          <span className="font-syne font-extrabold text-5xl text-white">{score}</span>
          <span className="font-syne text-xl text-white/40 mb-1">/ {qs.length}</span>
          <span className="font-mono text-sm text-white/40 mb-2 ml-1">{pct}%</span>
        </div>
        <p className="text-sm text-white/50 font-syne mb-5">{verdict}</p>

        <div className="h-[1px] bg-white/10 mb-5" />

        <div className="flex flex-col gap-2 max-h-64 overflow-y-auto pr-1 mb-6
                        [&::-webkit-scrollbar]:w-[3px]
                        [&::-webkit-scrollbar-track]:bg-transparent
                        [&::-webkit-scrollbar-thumb]:bg-white/20
                        [&::-webkit-scrollbar-thumb]:rounded-full">
          {qs.map((q, i) => {
            const ok = answers[i] === q.correct
            return (
              <div
                key={q.id}
                style={{ animationDelay: `${i * 50}ms` }}
                className={`animate-slideIn rounded-lg border px-4 py-3 text-sm font-syne
                  ${ok
                    ? "border-green-400/25 bg-green-400/5"
                    : "border-red-400/25 bg-red-400/5"
                  }`}
              >
                <p className="font-semibold text-white mb-1">
                  {i + 1}. {q.question}
                </p>
                {!ok && (
                  <p className="text-xs text-white/50 leading-relaxed">
                    <span className="text-red-400">
                      Sizniki: {answers[i] !== null ? q.answers[answers[i]] : "—"}
                    </span>
                    {" · "}
                    <span className="text-green-400">
                      To'g'ri: {q.answers[q.correct]}
                    </span>
                  </p>
                )}
              </div>
            )
          })}
        </div>

        <button
          onClick={onHome}
          className="w-full border border-white/25 text-white font-syne font-semibold
                     text-sm tracking-[3px] py-3 rounded-lg transition-all duration-300
                     hover:bg-white hover:text-black hover:border-white
                     hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,255,255,0.12)]
                     active:scale-95"
        >
          HOME
        </button>
      </div>
    </div>
  )
}

export default ResultPage