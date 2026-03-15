import React from 'react'
import { levels } from '../data/questions'

const LevelPage = ({ onSelect }) => {
  return (
    <div className="flex flex-col items-center gap-8 w-full animate-fadeUp">
      <div className="flex flex-col items-center gap-1">
        <img src="/logo.png" alt="shjkh" className="w-30 h-auto" />

      </div>

      <div className="flex flex-col gap-3 w-full max-w-xs">
        {levels.map((lvl, i) => (
          <button
            key={lvl.id}
            onClick={() => onSelect(lvl.id)}
            style={{ animationDelay: `${i * 70}ms` }}
            className="animate-slideIn border border-white/20 text-white font-syne font-semibold
                       text-sm tracking-[2px] py-4 px-6 rounded-lg text-center
                       transition-all duration-250
                       hover:border-white hover:bg-white hover:text-black
                       hover:translate-x-2 hover:shadow-[0_4px_20px_rgba(255,255,255,0.1)]
                       active:scale-95"
          >
            {lvl.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default LevelPage