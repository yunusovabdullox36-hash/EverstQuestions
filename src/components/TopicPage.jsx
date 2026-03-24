import React from 'react'

const topics = [
  { id: 'to_be',               label: 'To be' },
  { id: 'simple_present',      label: 'Simple Present' },
  { id: 'simple_past',         label: 'Simple Past' },
  { id: 'present_continuous',  label: 'Present Continuous' },
  { id: 'present_perfect',     label: 'Present Perfect' },
  { id: 'past_perfect',        label: 'Past Perfect' },
  { id: 'future',              label: 'Future Tenses' },
  { id: 'conditionals',        label: 'Conditionals' },
  { id: 'passive',             label: 'Passive Voice' },
  { id: 'modals',              label: 'Modal Verbs' },
]

const TopicPage = ({ level, onSelect, onBack }) => {
  return (
    <div className="flex flex-col items-center gap-8 w-full animate-fadeUp">
      <div className="flex flex-col items-center gap-1">
        <img src="/logo.png" alt="shjkh" className="w-30 h-auto" />
      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        {topics.map((topic, i) => (
          <button
            key={topic.id}
            onClick={() => onSelect(topic)}
            style={{ animationDelay: `${i * 70}ms` }}
            className="animate-slideIn border border-white/20 text-white font-syne font-semibold
                       text-sm tracking-[2px] py-4 px-6 rounded-lg text-center
                       transition-all duration-250
                       hover:border-white hover:bg-white hover:text-black
                       hover:translate-x-2 hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)]
                       active:scale-95"
          >
            {topic.label}
          </button>
        ))}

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

export default TopicPage