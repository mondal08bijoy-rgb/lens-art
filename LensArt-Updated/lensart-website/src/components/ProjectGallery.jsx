import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { projects } from '../data/content'

export default function ProjectGallery({ limit }) {
  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)
  const filters = ['All', 'Wedding', 'Pre-wedding', 'Events', 'Portraits', 'Commercial']
  const visible = projects.filter(p => filter === 'All' || p.category === filter).slice(0, limit || projects.length)
  const currentIndex = active ? projects.findIndex(p => p.id === active.id) : -1
  const change = (direction) => setActive(projects[(currentIndex + direction + projects.length) % projects.length])
  return <>
    <div className="gallery-filters">{filters.map(f => <button key={f} className={filter===f?'active':''} onClick={()=>setFilter(f)}>{f}</button>)}</div>
    <motion.div layout className="project-grid">{visible.map((p,i)=><motion.button layout key={p.id} className={`project-card ${p.size}`} onClick={()=>setActive(p)} initial={{opacity:0,y:20}} animate={{opacity:1,y:0}} transition={{delay:i*.045}}>
      <img src={p.image} alt={p.title} loading="lazy"/><span className="project-shade"/><span className="project-meta"><span><small>{p.category} · {p.year}</small><b>{p.title}</b></span><i><ArrowUpRight size={18}/></i></span>
    </motion.button>)}</motion.div>
    <AnimatePresence>{active && <motion.div className="lightbox" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setActive(null)}>
      <button className="lightbox-close" onClick={()=>setActive(null)} aria-label="Close"><X/></button><button className="lightbox-arrow left" onClick={e=>{e.stopPropagation();change(-1)}} aria-label="Previous"><ChevronLeft/></button>
      <motion.div className="lightbox-content" initial={{scale:.96,y:15}} animate={{scale:1,y:0}} onClick={e=>e.stopPropagation()}><img src={active.image} alt={active.title}/><div><span className="eyebrow">{active.category} / {active.year}</span><h3>{active.title}</h3><p>{active.location}</p></div></motion.div>
      <button className="lightbox-arrow right" onClick={e=>{e.stopPropagation();change(1)}} aria-label="Next"><ChevronRight/></button>
    </motion.div>}</AnimatePresence>
  </>
}
