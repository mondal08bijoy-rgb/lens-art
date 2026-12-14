import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X, Instagram, Facebook, Phone } from 'lucide-react'

const links = [
  ['Home', '/'], ['Portfolio', '/portfolio'], ['Films', '/films'],
  ['About', '/about'], ['Services', '/services'], ['Contact', '/contact']
]

export function AmbientBackground() {
  return <div className="ambient" aria-hidden="true">
    <div className="ambient-orb orb-one"/><div className="ambient-orb orb-two"/>
    <div className="ambient-orb orb-three"/><div className="ambient-grid"/><div className="grain"/>
  </div>
}

export function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  useEffect(() => setOpen(false), [location.pathname])
  return <header className="site-header glass">
    <Link to="/" className="brand" aria-label="LensArt home"><span className="brand-mark">L<span>.</span></span><span className="brand-name">LENSART</span></Link>
    <nav className="desktop-nav">{links.map(([label, path]) => <NavLink key={path} to={path} end={path === '/'}>{label}</NavLink>)}</nav>
    <Link to="/contact" className="header-cta">Let's talk <ArrowUpRight size={15}/></Link>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Toggle navigation">{open ? <X/> : <Menu/>}</button>
    <AnimatePresence>{open && <motion.nav className="mobile-nav glass" initial={{opacity:0,y:-12}} animate={{opacity:1,y:0}} exit={{opacity:0,y:-12}}>{links.map(([label,path]) => <NavLink key={path} to={path} end={path==='/'}>{label}<ArrowUpRight size={16}/></NavLink>)}</motion.nav>}</AnimatePresence>
  </header>
}

export function Footer() {
  return <footer className="footer">
    <div className="footer-top"><div><div className="footer-logo">LENSART<span>.</span></div><p>Real moments. Lasting frames.<br/>Stories made to be felt.</p></div>
      <div className="footer-links"><span className="eyebrow">EXPLORE</span><Link to="/portfolio">Portfolio</Link><Link to="/films">Films</Link><Link to="/about">Our story</Link><Link to="/services">Services</Link></div>
      <div className="footer-links"><span className="eyebrow">GET IN TOUCH</span><a href="tel:+8801400711120">+880 1400-711120</a><a href="https://www.facebook.com/LensArt4u/" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={13}/></a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={13}/></a><span>Khulna, Bangladesh</span></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} LensArt. All rights reserved.</span><span>Website concept & development <b>Bijoy Mondal</b></span><span>BEYOND THE FRAME</span></div>
  </footer>
}

export function PageShell({ children }) {
  const location = useLocation()
  useEffect(() => { window.scrollTo({top:0,behavior:'instant'}) }, [location.pathname])
  useEffect(() => {
    const move = (event) => {
      document.documentElement.style.setProperty('--pointer-x', `${event.clientX}px`)
      document.documentElement.style.setProperty('--pointer-y', `${event.clientY}px`)
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [])
  return <><AmbientBackground/><div className="cursor-aura" aria-hidden="true"/><Header/><main>{children}</main><Footer/></>
}

export function SectionHeading({ kicker, title, italic, copy, align='left' }) {
  return <div className={`section-heading align-${align}`}><span className="eyebrow">{kicker}</span><h2>{title} <em>{italic}</em></h2>{copy && <p>{copy}</p>}</div>
}

export function Reveal({ children, className='' }) {
  return <motion.div className={className} initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}} viewport={{once:true, amount:.14}} transition={{duration:.75,ease:[.22,1,.36,1]}}>{children}</motion.div>
}

export function CTA({ title='Have a story in mind?', text='Let’s create something you will want to revisit, forever.' }) {
  return <section className="cta-panel glass"><div className="cta-glow"/><div><span className="eyebrow">YOUR STORY STARTS HERE</span><h2>{title}</h2><p>{text}</p></div><Link className="round-link" to="/contact"><ArrowUpRight size={25}/></Link></section>
}
