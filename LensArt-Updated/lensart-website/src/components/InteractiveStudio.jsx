import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Aperture, ArrowUpRight, Sparkles } from 'lucide-react'
import { images } from '../data/content'

const moods = [
  { name: 'Romantic', note: 'Soft light. Honest emotion. A little magic.', tone: 'linear-gradient(135deg, rgba(174,119,173,.38), rgba(59,68,112,.3))', image: images.couple, tag: 'A LOVE STORY' },
  { name: 'Cinematic', note: 'Bold frames with a film-like atmosphere.', tone: 'linear-gradient(135deg, rgba(55,103,139,.42), rgba(105,63,139,.3))', image: images.film, tag: 'IN MOTION' },
  { name: 'Timeless', note: 'Elegant details that never go out of style.', tone: 'linear-gradient(135deg, rgba(171,133,88,.35), rgba(86,72,105,.3))', image: images.bride, tag: 'FOREVER IN FRAME' },
]

export default function InteractiveStudio() {
  const [active, setActive] = useState(0)
  const mood = moods[active]
  return <section className="story-studio section-pad">
    <div className="studio-heading">
      <div><span className="eyebrow"><Sparkles size={13}/> THE LENSART SIGNATURE EXPERIENCE</span><h2>What should your story <em>feel like?</em></h2><p>Choose a mood. Explore a visual direction. Your story, your atmosphere.</p></div>
      <span className="studio-index">INTERACTIVE / 01</span>
    </div>
    <div className="studio-shell glass">
      <div className="studio-controls">
        <span className="eyebrow">01 — SELECT YOUR MOOD</span>
        {moods.map((item, i) => <button key={item.name} className={`mood-option ${active===i?'active':''}`} onClick={()=>setActive(i)}><span>0{i+1}</span>{item.name}<ArrowUpRight size={15}/></button>)}
        <div className="studio-note"><Aperture size={17}/><span>Every celebration has its own visual language. Let's find yours.</span></div>
      </div>
      <div className="studio-preview" style={{backgroundImage:`${mood.tone}, url(${mood.image})`}}>
        <AnimatePresence mode="wait">
          <motion.div key={mood.name} className="studio-preview-copy" initial={{opacity:0,y:18,filter:'blur(8px)'}} animate={{opacity:1,y:0,filter:'blur(0px)'}} exit={{opacity:0,y:-12,filter:'blur(6px)'}} transition={{duration:.45}}>
            <span className="eyebrow">{mood.tag}</span><h3>{mood.name}<br/><em>in every frame.</em></h3><p>{mood.note}</p>
          </motion.div>
        </AnimatePresence>
        <span className="studio-preview-label">LENSART / VISUAL MOODBOARD</span>
      </div>
    </div>
  </section>
}
