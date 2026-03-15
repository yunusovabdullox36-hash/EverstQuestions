import React, { useState } from 'react'
import WelcomePage from './components/WelcomePage'
import LevelPage from './components/LevelPage'
import QuizPage from './components/QuizPage'
import ResultPage from './components/ResultPage'

const App = () => {
  const [page, setPage] = useState('welcome')
  const [level, setLevel] = useState(null)
  const [answers, setAnswers] = useState([])

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-5">
      <div className="w-full max-w-2xl min-h-[440px] bg-[#0a0a0a] border border-white/10
                      rounded-2xl p-10 flex flex-col items-center justify-center">
        {page === 'welcome' && (
          <WelcomePage onStart={() => setPage('level')} />
        )}
        {page === 'level' && (
          <LevelPage onSelect={(lvl) => { setLevel(lvl); setPage('quiz') }} />
        )}
        {page === 'quiz' && (
          <QuizPage
            level={level}
            onFinish={(ans) => { setAnswers(ans); setPage('result') }}
          />
        )}
        {page === 'result' && (
          <ResultPage
            level={level}
            answers={answers}
            onHome={() => { setLevel(null); setAnswers([]); setPage('welcome') }}
          />
        )}
      </div>
    </div>
  )
}

export default App