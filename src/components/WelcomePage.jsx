import React from 'react'

const WelcomePage = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center gap-8 animate-fadeUp">
      <div className="flex flex-col items-center gap-1">
        <img src="/logo.png" alt="shjkh" className="w-30 h-auto" />

      </div>

      <p className="text-white/50 text-sm tracking-widest font-syne text-center">
        Study In Monster Mode. <br />
        Achieve Monster Results!

      </p>

      <button
        onClick={onStart}
        className="border border-white/30 text-white font-syne font-semibold text-sm
                   tracking-[3px] px-10 py-3 rounded-lg transition-all duration-300
                   hover:bg-white hover:text-black hover:border-white
                   hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(255,255,255,0.15)]
                   active:scale-95"
      >
        GET STARTED
      </button>
    </div>
  )
}

export default WelcomePage