import React from 'react'

// PDF fayllarini shu yerga qo'shing
// format: topic_id + '_' + level  →  fayl yo'li public/pdfs/ ichida
const pdfFiles = {
  to_be_beginner:              '/pdfs/to_be_beginner.pdf',
  simple_present_beginner:     '/pdfs/simple_present_beginner.pdf',
  simple_past_beginner:        '/pdfs/simple_past_beginner.pdf',
  present_continuous_beginner: '/pdfs/present_continuous_beginner.pdf',
  present_perfect_beginner:    '/pdfs/present_perfect_beginner.pdf',
  // qolganlarini o'zingiz qo'shasiz...
}

const SubjectPage = ({ level, topic, onSelectSubject, onBack }) => {
  const handleClick = (subjectId) => {
    if (subjectId === 'pdf') {
      const key = `${topic.id}_${level}`
      const file = pdfFiles[key]
      if (file) {
        window.open(file, '_blank')
      } else {
        alert("PDF hali qo'shilmagan")
      }
      return
    }
    onSelectSubject(subjectId)
  }

  return (
    <div className="flex flex-col items-center gap-8 w-full animate-fadeUp">
      <div className="flex flex-col items-center gap-1">
        <img src="/logo.png" alt="shjkh" className="w-30 h-auto" />
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        {/* Topic + Level header */}
        <div className="border border-white/10 rounded-xl px-6 py-4 text-center mb-1">
          <p className="font-mono text-[10px] tracking-[3px] text-white/40 uppercase mb-1">
            {level}
          </p>
          <p className="font-syne font-bold text-white text-base tracking-wide">
            {topic.label}
          </p>
        </div>

        {/* 2x2 grid */}
        <div className="grid grid-cols-2 gap-3">
          {['grammar', 'listening', 'games', 'question'].map((sub, i) => (
            <button
              key={sub}
              onClick={() => handleClick(sub)}
              style={{ animationDelay: `${i * 70}ms` }}
              className="animate-slideIn border border-white/20 text-white font-syne font-semibold
                         text-sm tracking-[2px] py-4 px-2 rounded-lg text-center capitalize
                         transition-all duration-250
                         hover:border-white hover:bg-white hover:text-black
                         hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)]
                         active:scale-95"
            >
              {sub}
            </button>
          ))}
        </div>

        {/* PDF — full width */}
        <button
          onClick={() => handleClick('pdf')}
          style={{ animationDelay: '280ms' }}
          className="animate-slideIn border border-white/20 text-white font-syne font-semibold
                     text-sm tracking-[2px] py-4 px-6 rounded-lg text-center
                     transition-all duration-250
                     hover:border-white hover:bg-white hover:text-black
                     hover:-translate-y-1 hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)]
                     active:scale-95"
        >
          PDF
        </button>

        {/* Back */}
        <button
          onClick={onBack}
          className="border border-white/10 text-white/40 font-syne font-semibold
                     text-sm tracking-[2px] py-3 px-6 rounded-lg text-center
                     transition-all duration-200
                     hover:border-white/30 hover:text-white/70
                     active:scale-95"
        >
          ← back
        </button>
      </div>
    </div>
  )
}

export default SubjectPage