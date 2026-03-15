import React, { useState } from 'react'
import { questions } from '../data/questions'

const QuizPage = ({ level, onFinish }) => {
  const qs = questions[level]
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState(new Array(qs.length).fill(null))

  const selectAnswer = (idx) => {
    const newAnswers = [...answers]
    newAnswers[current] = idx
    setAnswers(newAnswers)
  }

  const next = () => {
    if (current < qs.length - 1) setCurrent(current + 1)
  }

  const prev = () => {
    if (current > 0) setCurrent(current - 1)
  }

  const submit = () => {
    onFinish(answers)
  }

  const isLast = current === qs.length - 1

  return (
    <div className="flex flex-col items-center gap-6 w-full animate-fadeUp text-white">
      <div className="flex flex-col items-center gap-1">
        <img  src="/logo.png" alt="quiz" className="w-30 h-auto" />
      </div>

      <div className="w-full max-w-md">
        <div className="font-mono text-[10px] tracking-[3px] text-white/40 uppercase mb-6 text-center">
          {level} test
        </div>

        <div className="w-full bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <span className="font-mono text-sm text-white/60">
              {current + 1} / {qs.length}
            </span>
            
          </div>

          <h2 className="font-syne font-semibold text-lg text-white mb-6 leading-relaxed">
            {qs[current].question}
          </h2>

          <div className="space-y-3">
            {qs[current].answers.map((answer, idx) => (
              <button
                key={idx}
                onClick={() => selectAnswer(idx)}
                className={`w-full p-4 text-left rounded-lg border transition-all duration-200 font-syne text-sm
                  ${answers[current] === idx
                    ? 'border-white/40 bg-white/10 shadow-md scale-[1.02]'
                    : 'border-white/10 hover:border-white/30 hover:bg-white/5'
                  }`}
              >
                {answer}
              </button>
            ))}
          </div>
        </div>

        <div className="flex gap-3 w-full">
          {current > 0 && (
            <button
              onClick={prev}
              className="flex-1 border border-white/20 text-white/70 font-syne font-semibold text-sm
                         py-3 px-4 rounded-lg transition-all duration-200
                         hover:border-white/40 hover:text-white hover:bg-white/5
                         active:scale-95"
            >
              ←
            </button>
          )}
          <button
            onClick={isLast ? submit : next}
            disabled={answers[current] === null}
            className={`flex-1 border font-syne font-semibold text-sm py-3 px-4 rounded-lg 
                       transition-all duration-300 active:scale-95
                       disabled:opacity-30 disabled:cursor-not-allowed
                       ${isLast
                         ? 'border-white/30 text-white hover:bg-white hover:text-black hover:border-white'
                         : 'border-white/30 text-white hover:bg-white/10 hover:border-white/50'
                       }`}
          >
            {isLast ? 'Finish →' : '→'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default QuizPage