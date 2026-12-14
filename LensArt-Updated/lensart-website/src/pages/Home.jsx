import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play, Sparkles } from 'lucide-react'
import { images, projects, services } from '../data/content'
import { CTA, Reveal, SectionHeading } from '../components/Layout'
import ProjectGallery from '../components/ProjectGallery'
import InteractiveStudio from '../components/InteractiveStudio'

export default function Home(){
  return <>
    <section className="hero">
      <div className="hero-image" style={{backgroundImage:`url(${images.hero})`}}/><div className="hero-vignette"/>
      <div className="hero-content"><motion.span className="eyebrow hero-kicker" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.2}}>PHOTOGRAPHY · CINEMATOGRAPHY · STORYTELLING</motion.span>
        <motion.h1 initial={{opacity:0,y:35}} animate={{opacity:1,y:0}} transition={{duration:1,delay:.35}}>BEYOND<br/><em>THE FRAME.</em></motion.h1>
        <motion.div className="hero-bottom" initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.9}}><p>We turn fleeting moments into<br/>stories that stay with you.</p><Link to="/portfolio" className="hero-discover">DISCOVER OUR WORK <ArrowUpRight size={16}/></Link></motion.div>
      </div>
      <div className="hero-side-note">KHULNA, BANGLADESH <span/> AVAILABLE WORLDWIDE</div>
      <a className="scroll-cue" href="#intro"><span>SCROLL TO EXPLORE</span><ArrowDown size={15}/></a>
      <div className="hero-index">01 <span/> 06</div>
    </section>

    <section className="intro section-pad" id="intro"><Reveal><div className="intro-label"><span className="eyebrow">A DIFFERENT WAY OF SEEING</span><span className="intro-number">01 / 05</span></div><div className="intro-main"><h2>Some moments<br/>deserve to <em>live forever.</em></h2><div className="intro-copy"><p>At LensArt, we believe the most beautiful stories are never just seen — they are felt. Through thoughtful photography and cinematic films, we preserve the atmosphere, emotion and little details that make your story yours.</p><Link to="/about" className="text-link">GET TO KNOW US <ArrowUpRight size={15}/></Link></div></div></Reveal></section>

    <section className="featured section-pad"><Reveal><SectionHeading kicker="SELECTED STORIES / 2024—26" title="Frames that" italic="feel like you." copy="A glimpse into the celebrations, connections and in-between moments we have had the privilege to capture."/></Reveal><ProjectGallery limit={4}/><div className="center-action"><Link to="/portfolio" className="outline-link">EXPLORE THE PORTFOLIO <ArrowUpRight size={16}/></Link></div></section>

    <section className="film-feature"><div className="film-bg" style={{backgroundImage:`url(${images.film})`}}/><div className="film-overlay"/><Reveal className="film-content"><span className="eyebrow">MORE THAN A PHOTOGRAPH</span><h2>Some stories<br/>are meant to <em>move.</em></h2><Link to="/films" className="play-link"><span><Play size={17} fill="currentColor"/></span> ENTER THE FILM ROOM</Link></Reveal><span className="film-vertical">LENSART MOTION PICTURES</span></section>

    <InteractiveStudio />

    <section className="services-preview section-pad"><Reveal><SectionHeading kicker="WHAT WE CREATE" title="Made with intention." italic="Made to last."/></Reveal><div className="service-list">{services.slice(0,4).map(s=><Reveal key={s.number} className="service-row"><span className="service-number">{s.number}</span><h3>{s.title}</h3><p>{s.text}</p><ArrowUpRight size={19}/></Reveal>)}</div><Link to="/services" className="text-link">DISCOVER OUR SERVICES <ArrowUpRight size={15}/></Link></section>

    <section className="quote-section"><div className="quote-orb"/><Reveal><Sparkles size={19}/><blockquote>“The best photographs don’t just show you how it looked. They remind you how it <em>felt.</em>”</blockquote><span className="eyebrow">THE LENSART PHILOSOPHY</span></Reveal></section>
    <div className="section-pad"><CTA title="Your story deserves to be told."/></div>
  </>
}
