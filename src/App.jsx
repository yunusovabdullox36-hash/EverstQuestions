import { useState } from 'react'
import WelcomePage  from './components/WelcomePage'
import LevelPage    from './components/LevelPage'
import TopicPage    from './components/TopicPage'
import SubjectPage  from './components/SubjectPage'
import QuizPage     from './components/QuizPage'
import ResultPage   from './components/ResultPage'

const App = () => {
  const [page,    setPage]    = useState('welcome')
  const [level,   setLevel]   = useState(null)
  const [topic,   setTopic]   = useState(null)
  const [answers, setAnswers] = useState([])

  const handleSelectLevel = (lvl) => {
    setLevel(lvl)
    setPage('topic')
  }

  const handleSelectTopic = (t) => {
    setTopic(t)
    setPage('subject')
  }

  const handleSelectSubject = (subjectId) => {
    if (subjectId === 'question') {
      setPage('quiz')
    }
  }

  const handleFinish = (ans) => {
    setAnswers(ans)
    setPage('result')
  }

  const handleHome = () => {
    setLevel(null)
    setTopic(null)
    setAnswers([])
    setPage('welcome')
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-xl bg-[#0a0a0a] border border-white/10 rounded-2xl
                      p-6 sm:p-8 md:p-10
                      flex flex-col items-center justify-center
                      min-h-[480px]">

        {page === 'welcome' && (
          <WelcomePage onStart={() => setPage('level')} />
        )}
        {page === 'level' && (
          <LevelPage onSelect={handleSelectLevel} />
        )}
        {page === 'topic' && (
          <TopicPage
            level={level}
            onSelect={handleSelectTopic}
            onBack={() => setPage('level')}
          />
        )}
        {page === 'subject' && (
          <SubjectPage
            level={level}
            topic={topic}
            onSelectSubject={handleSelectSubject}
            onBack={() => setPage('topic')}
          />
        )}
        {page === 'quiz' && (
          <QuizPage level={level} onFinish={handleFinish} />
        )}
        {page === 'result' && (
          <ResultPage level={level} answers={answers} onHome={handleHome} />
        )}
      </div>
    </div>
  )
}

export default App