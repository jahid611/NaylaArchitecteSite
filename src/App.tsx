import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { useState, useEffect, useRef } from 'react'
import type { MouseEvent } from 'react'
import { 
  ArrowRight, Play, Sparkles, 
  Calculator, Globe, Clock, Plane, 
  Building2, MapPin, Briefcase, X, ZoomIn, CheckCircle2, Menu,
  FileText, Ruler, Component, Camera, HardHat, BoxSelect,
  Brain, PenTool, Smartphone, Palette, Lock, Zap,
  Layers, PenLine, FolderKanban, ShieldCheck, MessageCircle, Trello, GraduationCap
} from 'lucide-react'

// ─────────────────────────────────────────────
//  ANIMATION VARIANTS
// ─────────────────────────────────────────────
const ease = [0.16, 1, 0.3, 1] as const

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(8px)' },
  visible: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 1, ease } }
}

const fadeLeft: Variants = {
  hidden: { opacity: 0, x: -40, filter: 'blur(8px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease } }
}

const fadeRight: Variants = {
  hidden: { opacity: 0, x: 40, filter: 'blur(8px)' },
  visible: { opacity: 1, x: 0, filter: 'blur(0px)', transition: { duration: 1, ease } }
}

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } }
}

// ─────────────────────────────────────────────
//  MAC OS WINDOW WRAPPER (Gris Anthracite & Blanc)
// ─────────────────────────────────────────────
function MacWindow({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <div className={`relative flex flex-col overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.2)] transition-all duration-700 rounded-[24px] md:rounded-[32px] bg-white ring-1 ring-zinc-200 ${className}`}>
      <div className="relative z-10 flex items-center gap-2 px-4 py-3 md:px-5 md:py-4 border-b border-zinc-200 bg-zinc-50/90 backdrop-blur-md">
        <div className="w-3 h-3 rounded-full bg-zinc-300 shadow-inner" />
        <div className="w-3 h-3 rounded-full bg-zinc-300 shadow-inner" />
        <div className="w-3 h-3 rounded-full bg-zinc-300 shadow-inner" />
      </div>
      <div className="relative flex-1 w-full h-full flex overflow-hidden bg-white">
        {children}
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
//  BOUTON MAGNÉTIQUE
// ─────────────────────────────────────────────
function MagneticButton({ children, className, href }: { children: React.ReactNode, className?: string, href: string }) {
  const ref = useRef<HTMLAnchorElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 150, damping: 15 })
  const sy = useSpring(y, { stiffness: 150, damping: 15 })

  const handleMouse = (e: MouseEvent) => {
    const rect = ref.current?.getBoundingClientRect()
    if (!rect) return
    const cx = e.clientX - rect.left - rect.width / 2
    const cy = e.clientY - rect.top - rect.height / 2
    x.set(cx * 0.2)
    y.set(cy * 0.2)
  }
  const reset = () => { x.set(0); y.set(0) }

  return (
    <motion.a ref={ref} href={href} style={{ x: sx, y: sy }} onMouseMove={handleMouse} onMouseLeave={reset} className={className}>
      {children}
    </motion.a>
  )
}

// ─────────────────────────────────────────────
//  OVERLAY DE BRUIT CSS
// ─────────────────────────────────────────────
function NoiseOverlay({ opacity = 0.03 }: { opacity?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0 z-10"
      style={{
        opacity,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
        backgroundSize: '200px 200px',
      }}
    />
  )
}

// ─────────────────────────────────────────────
//  BADGE ÉDITORIAL (Thème Marron)
// ─────────────────────────────────────────────
function EditorialBadge({ children }: { children: React.ReactNode }) {
  return (
    <div className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-amber-800">
      <div className="w-8 h-px bg-amber-800/30"></div>
      {children}
      <div className="w-8 h-px bg-amber-800/30"></div>
    </div>
  )
}

// ─────────────────────────────────────────────
//  PAGE PRINCIPALE
// ─────────────────────────────────────────────
export default function LandingPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  // ────────────────────────────────────────────────────────
  // NAVIGATION (Textes Archi)
  // ────────────────────────────────────────────────────────
  const navLinks = [
    { label: 'Projets & Charrettes', id: 'agency' },
    { label: 'Studio Digital', id: 'experience' },
    { label: 'Portfolio Live', id: 'guest-app' },
    { label: 'IA Conception', id: 'wedding-ai' },
    { label: 'Futur & HMONP', id: 'post-wedding' },
    { label: 'Offres Étudiants', id: 'pricing' },
  ]

  return (
    <div className="relative font-sans text-zinc-900 selection:bg-amber-800 selection:text-white overflow-x-hidden min-h-screen bg-white">

      {/* ──────────────────────── LIGHTBOX ──────────────────────── */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] flex items-center justify-center cursor-zoom-out"
            style={{ background: 'rgba(24,24,27,0.95)', backdropFilter: 'blur(10px)' }} // Fond Anthracite
          >
            <button aria-label="Fermer le plein écran" className="absolute top-8 right-8 text-white/40 hover:text-white transition-colors z-50">
              <X size={40} strokeWidth={1} />
            </button>
            <motion.div
              layoutId={selectedImage}
              className="relative w-[90vw] h-[85vh] shadow-[0_0_150px_rgba(0,0,0,0.5)]"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImage} alt="Detail de l'interface" className="absolute inset-0 w-full h-full object-contain" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ──────────────────────── MENU MOBILE ──────────────────────── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease }}
            className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-white/95 backdrop-blur-2xl"
          >
            <button aria-label="Fermer le menu" onClick={() => setMobileMenuOpen(false)} className="absolute top-8 right-8 text-zinc-900">
              <X size={32} strokeWidth={1.5} />
            </button>
            <nav className="flex flex-col items-center gap-8">
              {navLinks.map(({ label, id }) => (
                <button key={id} onClick={() => scrollTo(id)} className="text-3xl font-serif text-zinc-800 hover:text-amber-800 transition-colors tracking-tight">
                  {label}
                </button>
              ))}
              <div className="flex flex-col gap-4 mt-12 w-64">
                <a href="/login" className="h-14 flex items-center justify-center border-b border-zinc-300 text-xs font-black uppercase tracking-[0.2em] text-zinc-900"></a>
                <a href="/signup" className="h-14 flex items-center justify-center bg-zinc-900 text-white hover:bg-amber-800 transition-colors rounded-full text-xs font-black uppercase tracking-[0.2em] gap-2">
                  Mon Espace <ArrowRight size={14} />
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

     {/* ──────────────────────── NAVBAR ──────────────────────── */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-out ${
        isScrolled
          ? 'h-[80px] md:h-[90px] bg-white/80 backdrop-blur-xl border-b border-zinc-200/50 shadow-[0_4px_30px_rgba(0,0,0,0.03)]'
          : 'h-[120px] md:h-[140px] bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 h-full flex items-center">
          
          <div className="flex-1 flex items-center justify-start">
            <a href="/" aria-label="Accueil Architect OS" className={`relative transition-all duration-700 ease-in-out ${isScrolled ? 'w-[240px] md:w-[340px] h-12 md:h-16' : 'w-[280px] md:w-[420px] h-16 md:h-24'}`}>
              <img src="/logowospng.png" alt="Architect OS Logo" className="absolute inset-0 w-full h-full object-contain object-left" />
            </a>
          </div>

          <div className="hidden xl:flex flex-none items-center justify-center gap-10">
            {navLinks.map(({ label, id }) => (
              <button key={id} onClick={() => scrollTo(id)}
                className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-zinc-900 transition-colors relative group py-2 whitespace-nowrap">
                {label}
                <span className="absolute bottom-0 left-0 w-full h-px bg-amber-800 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
              </button>
            ))}
          </div>

          <div className="hidden md:flex flex-1 items-center justify-end gap-6">
            <a href="/login" className="text-[11px] font-bold uppercase tracking-[0.2em] text-zinc-500 hover:text-zinc-900 transition-all whitespace-nowrap">
              
            </a>

          </div>

          <div className="flex flex-1 justify-end xl:hidden">
            <button aria-label="Ouvrir le menu principal" onClick={() => setMobileMenuOpen(true)} className="p-2 text-zinc-900">
              <Menu size={32} strokeWidth={1} />
            </button>
          </div>

        </div>
      </nav>

      <main>
        {/* ══════════════════════════════════════════════════════════════
           HERO SECTION
        ══════════════════════════════════════════════════════════════ */}
        <section className="relative z-10 min-h-screen flex flex-col items-center justify-center pt-52 md:pt-64 pb-20 px-6 overflow-hidden bg-white">
          
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            {/* Taches de lumière marron/beige très subtiles */}
            <div className="absolute top-[10%] left-[20%] w-[50vw] h-[50vw] bg-[radial-gradient(ellipse_at_center,_rgba(146,64,14,0.08)_0%,_transparent_60%)] blur-[80px]" />
            <div className="absolute bottom-[20%] right-[10%] w-[40vw] h-[40vw] bg-[radial-gradient(ellipse_at_center,_rgba(39,39,42,0.05)_0%,_transparent_60%)] blur-[80px]" />
          </div>
          <NoiseOverlay opacity={0.02} />

          <motion.div initial="hidden" animate="visible" variants={stagger} className="max-w-[1400px] mx-auto text-center relative z-10">

            <motion.div variants={fadeUp} className="flex justify-center mb-10">
              <EditorialBadge>Le Système d'Exploitation de l'Architecte</EditorialBadge>
            </motion.div>

            <motion.h1 variants={fadeUp}
              className="font-serif text-[clamp(4rem,10vw,11rem)] text-zinc-900 leading-[0.85] tracking-tighter text-balance mb-12">
              Arch OS<br />
              <span className="italic text-zinc-400 font-light">L'Excellence Structurelle.</span>
            </motion.h1>

            <motion.p variants={fadeUp} className="max-w-3xl mx-auto text-xl md:text-3xl text-zinc-500 leading-relaxed mb-6 font-light">
              Oubliez les fichiers AutoCAD éparpillés et les nuits blanches désorganisées.
            </motion.p>
            <motion.p variants={fadeUp} className="text-sm md:text-base text-amber-800 mb-12 tracking-wide font-medium">
              LA SUITE NUMÉRIQUE POUR LES ÉTUDIANTS AMBITIEUX ET LES FUTURS BÂTISSEURS.
            </motion.p>

            <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-16 text-xs font-black uppercase tracking-widest text-zinc-400">
              <Component size={14} className="text-amber-800" />
              <span>Plus de 500 projets modélisés</span>
              <Layers size={14} className="text-amber-800" />
            </motion.div>

            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-6 justify-center mb-32">
              <MagneticButton href="/signup"
                className="relative group h-16 md:h-20 px-12 md:px-16 bg-zinc-900 text-white rounded-full flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] overflow-hidden shadow-[0_10px_40px_rgba(24,24,27,0.2)] hover:shadow-[0_20px_60px_rgba(146,64,14,0.3)] hover:bg-amber-800 transition-all duration-500 w-full sm:w-auto"
              >
                <span className="relative z-10">Initialiser mon studio</span>
                <span className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
              </MagneticButton>

              <MagneticButton href="/contact"
                className="group h-16 md:h-20 px-12 md:px-16 bg-transparent border border-zinc-300 text-zinc-900 rounded-full flex items-center justify-center gap-4 text-xs font-black uppercase tracking-[0.2em] hover:border-zinc-900 transition-colors duration-500 w-full sm:w-auto"
              >
                <Play size={14} className="group-hover:scale-110 transition-transform text-amber-800" />
                Voir la démo
              </MagneticButton>
            </motion.div>

            {/* HERO MAC WINDOW */}
            <motion.div variants={fadeUp} className="relative w-full max-w-[1400px] mx-auto cursor-zoom-in group" onClick={() => setSelectedImage("/agencemariages.png")}>
              <div className="absolute inset-10 bg-zinc-900/5 blur-[80px] rounded-full pointer-events-none" />
              <MacWindow className="w-full group-hover:scale-[1.01] transition-transform duration-1000 ease-out">
                <img src="/agencemariages.png" alt="Interface Principale Architect OS" fetchPriority="high" className="w-full h-auto object-cover object-top" style={{ maxHeight: '80vh' }} />
              </MacWindow>
            </motion.div>
          </motion.div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 1 : PROS
        ══════════════════════════════════════════════════════════════ */}
        <section id="agency" className="relative py-32 md:py-48 px-6 bg-zinc-50 text-zinc-900 overflow-hidden border-t border-zinc-200/50">
          <NoiseOverlay opacity={0.03} />
          <div className="absolute bottom-0 right-0 w-[40vw] h-[40vw] bg-white/60 rounded-full blur-[150px]" />

          <div className="max-w-[1500px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-20 lg:gap-32">

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="w-full lg:w-1/2">
              
              <motion.div variants={fadeLeft} className="mb-10">
                <EditorialBadge>Gestion de Projets</EditorialBadge>
              </motion.div>

              <motion.h2 variants={fadeLeft}
                className="font-serif text-[clamp(4rem,8vw,8rem)] text-zinc-900 leading-[0.85] tracking-tighter mb-10">
                Standards <br />
                <span className="text-zinc-400 italic font-light">Professionnels.</span>
              </motion.h2>

              <motion.p variants={fadeLeft} className="text-xl text-zinc-500 font-light leading-relaxed mb-16 max-w-lg">
                "Pour mon PFE, Arch OS a tout changé. J'ai centralisé mes rendus, suivi mes heures de charrette et impressionné le jury avec une présentation impeccable." <br/><span className="text-sm font-bold mt-4 block text-amber-800">— Clara D., Étudiante M2 ENSA</span>
              </motion.p>

              <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {[
                  { icon: FolderKanban, title: "Multi-Projets (Semestres)", desc: "Gérez vos projets d'atelier et vos cours théoriques en parallèle." },
                  { icon: Ruler, title: "Mise en Page Auto", desc: "Respectez les chartes graphiques de votre école automatiquement." },
                  { icon: Lock, title: "Partage Sécurisé Profs", desc: "Générez des liens de suivi privés pour vos correcteurs." },
                  { icon: PenLine, title: "Suivi des Corrections", desc: "Annotez les retours de vos enseignants directement sur vos plans." },
                  { icon: Trello, title: "Tracker de Charrette", desc: "Gérez votre temps, vos nuits blanches et vos deadlines." },
                  { icon: GraduationCap, title: "Format Jury & Diplôme", desc: "Exportez vos dossiers en haute définition prêts pour l'impression." }
                ].map((feat, i) => (
                  <motion.div key={i} variants={fadeUp} className="flex flex-col gap-2">
                    <div className="flex items-center gap-3">
                      <feat.icon size={18} className="text-amber-800" />
                      <h4 className="font-bold text-zinc-900">{feat.title}</h4>
                    </div>
                    <p className="text-sm text-zinc-500 font-light">{feat.desc}</p>
                  </motion.div>
                ))}
              </motion.div>

              <motion.div variants={fadeLeft}>
                <a href="/signup" className="group inline-flex items-center gap-4 text-xs font-black uppercase tracking-[0.2em] text-zinc-900 hover:text-amber-800 transition-colors">
                  <div className="w-12 h-12 rounded-full border border-zinc-300 flex items-center justify-center group-hover:scale-110 transition-transform bg-white shadow-sm">
                      <ArrowRight size={16} />
                  </div>
                  Optimiser mes rendus
                </a>
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight}
              className="w-full lg:w-1/2 cursor-zoom-in group" onClick={() => setSelectedImage("/agencemariages.png")}>
              <MacWindow className="w-full shadow-[0_30px_80px_-20px_rgba(24,24,27,0.15)]">
                <img src="/agencemariages.png" alt="Espace Gestion Projet Étudiant" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700" />
              </MacWindow>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 2 : LA SUITE COMPLÈTE
        ══════════════════════════════════════════════════════════════ */}
        <section id="experience" className="relative py-32 md:py-48 px-6 bg-white overflow-hidden border-t border-zinc-100">
          <NoiseOverlay opacity={0.02} />

          <div className="max-w-[1500px] mx-auto relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="mb-24 md:mb-40 text-center lg:text-left">
              <motion.div variants={fadeUp} className="mb-10 lg:justify-start flex justify-center">
                <EditorialBadge>L'Arsenal Créatif</EditorialBadge>
              </motion.div>
              <motion.h2 variants={fadeUp}
                className="font-serif text-[clamp(4rem,8vw,8rem)] text-zinc-900 leading-[0.85] tracking-tighter">
                Les fondamentaux. <br />
                <span className="italic text-zinc-400 font-light">Centralisés.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="mt-8 text-xl text-zinc-500 font-light max-w-2xl mx-auto lg:mx-0">
                Nous avons connecté vos outils de conception (CAO, rendu, recherche) dans une interface unifiée et élégante. Passez moins de temps à chercher vos fichiers et plus de temps à concevoir.
              </motion.p>
            </motion.div>

            <div className="space-y-32 md:space-y-48">
              
              {/* ITEM 1 */}
              <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeLeft} className="w-full lg:w-5/12">
                      <h3 className="font-serif text-5xl text-zinc-900 mb-6">Matériauthèque & Coûts</h3>
                      <p className="text-xl text-zinc-500 font-light leading-relaxed">
                          Cataloguez vos textures, estimez les coûts des matériaux pour vos projets fictifs et gérez votre budget d'impression et de maquettes réelles.
                      </p>
                  </motion.div>
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight} className="w-full lg:w-7/12 cursor-zoom-in" onClick={() => setSelectedImage("/budget.png")}>
                      <MacWindow className="w-full group">
                          <img src="/budget.png" alt="Interface Budget / Matériaux" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                      </MacWindow>
                  </motion.div>
              </div>

              {/* ITEM 2 */}
              <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-32">
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight} className="w-full lg:w-5/12">
                      <h3 className="font-serif text-5xl text-zinc-900 mb-6">Programme & Surfacique</h3>
                      <p className="text-xl text-zinc-500 font-light leading-relaxed">
                          Analysez le programme de votre projet. Visualisez les surfaces, les relations entre les espaces (organigramme) et vérifiez la conformité aux demandes des enseignants.
                      </p>
                  </motion.div>
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeLeft} className="w-full lg:w-7/12 cursor-zoom-in" onClick={() => setSelectedImage("/seatingchart.png")}>
                      <MacWindow className="w-full group">
                          <img src="/seatingchart.png" alt="Interface Programme" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                      </MacWindow>
                  </motion.div>
              </div>

              {/* ITEM 3 */}
              <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-32">
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeLeft} className="w-full lg:w-5/12">
                      <h3 className="font-serif text-5xl text-zinc-900 mb-6">Phasage & Rendu</h3>
                      <p className="text-xl text-zinc-500 font-light leading-relaxed">
                          Esquisse, APS, APD, PRO... Suivez les phases de votre semestre. Planifiez vos temps de rendu 3D et de post-production pour éviter la panique de dernière minute.
                      </p>
                  </motion.div>
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight} className="w-full lg:w-7/12 cursor-zoom-in" onClick={() => setSelectedImage("/timeline.png")}>
                      <MacWindow className="w-full group">
                          <img src="/timeline.png" alt="Interface Timeline Projet" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                      </MacWindow>
                  </motion.div>
              </div>

              {/* ITEM 4 */}
              <div className="flex flex-col lg:flex-row-reverse items-center gap-16 lg:gap-32">
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight} className="w-full lg:w-5/12">
                      <h3 className="font-serif text-5xl text-zinc-900 mb-6">Références & Concept</h3>
                      <p className="text-xl text-zinc-500 font-light leading-relaxed">
                          Centralisez vos inspirations architecturales. Créez des planches de références, analysez les précédents et définissez le parti pris de votre projet.
                      </p>
                  </motion.div>
                  <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeLeft} className="w-full lg:w-7/12 cursor-zoom-in" onClick={() => setSelectedImage("/moodboard.png")}>
                      <MacWindow className="w-full group">
                          <img src="/moodboard.png" alt="Moodboard Architecture" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700" />
                      </MacWindow>
                  </motion.div>
              </div>

            </div>

            {/* ICONS GRID */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-16 mt-48 pt-24 border-t border-zinc-200/50">
              {[
                { icon: Ruler, label: "Outils de Mesure" },
                { icon: Layers, label: "Gestion des Calques" },
                { icon: Building2, label: "Modèle BIM Light" },
                { icon: BoxSelect, label: "Exports Vectoriels" },
              ].map((item, i) => (
                <motion.div key={i} variants={fadeUp} className="flex flex-col items-center gap-4 group cursor-default">
                  <div className="w-16 h-16 rounded-full bg-zinc-50 border border-zinc-200 flex items-center justify-center group-hover:bg-amber-800 group-hover:text-white transition-colors duration-500 text-zinc-500">
                    <item.icon size={24} strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-black uppercase tracking-widest text-zinc-500 group-hover:text-amber-800 transition-colors text-center">{item.label}</span>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 3 : GUEST APP (PORTFOLIO) -> FOND ANTHRACITE MASSICO
        ══════════════════════════════════════════════════════════════ */}
        <section id="guest-app" className="relative py-32 md:py-48 px-6 bg-zinc-900 text-white overflow-hidden border-t border-zinc-800">
          <div className="max-w-[1500px] mx-auto flex flex-col lg:flex-row items-center gap-20 lg:gap-32 relative z-10">

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
              className="w-full lg:w-1/2">
              
              <motion.div variants={fadeLeft} className="mb-10">
                {/* Badge adapté pour le fond sombre */}
                <div className="inline-flex items-center gap-3 text-[10px] font-black uppercase tracking-[0.25em] text-amber-500">
                  <div className="w-8 h-px bg-amber-500/50"></div>
                  Portfolio Dynamique™
                  <div className="w-8 h-px bg-amber-500/50"></div>
                </div>
              </motion.div>

              <motion.h2 variants={fadeLeft}
                className="font-serif text-[clamp(3.5rem,6vw,6rem)] text-white leading-[0.9] tracking-tighter mb-10">
                Présentation <br />
                <span className="italic text-amber-600 font-light">Immersive.</span>
              </motion.h2>

              <motion.p variants={fadeLeft} className="text-xl text-zinc-400 leading-relaxed mb-16 max-w-lg font-light">
                Ne présentez plus jamais des PDFs statiques. Offrez aux jurys et aux agences un portfolio web interactif généré instantanément. Navigable sur mobile, tablette et écran géant.
              </motion.p>

              <motion.div variants={stagger} className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 border-t border-zinc-800 pt-8">
                {[
                  { icon: Globe, title: "Lien Public/Privé", desc: "Partagez votre travail avec un simple lien ou un QR code sur votre CV." },
                  { icon: Building2, title: "Viewer 3D Web", desc: "Intégrez vos modèles SketchUp/Revit pour une exploration interactive sans logiciel." },
                  { icon: Layers, title: "Mode 'Présentation'", desc: "Interface épurée optimisée pour la projection lors des soutenances." },
                  { icon: MessageCircle, title: "Feedback en direct", desc: "Recevez des commentaires précis sur des zones spécifiques de vos rendus." },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp} className="group flex flex-col gap-3 hover:bg-zinc-800/50 p-4 rounded-2xl transition-colors -ml-4">
                    <div className="flex items-center gap-3">
                      <item.icon size={20} strokeWidth={1.5} className="text-amber-600" />
                      <h3 className="font-serif text-xl text-white">{item.title}</h3>
                    </div>
                    <p className="text-zinc-400 font-light text-sm leading-relaxed">{item.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            {/* IPHONE MOCKUP */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight}
              className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[550px] md:min-h-[800px]">
              <div className="absolute inset-0 bg-amber-900/20 blur-[100px] rounded-full pointer-events-none" />
              
              <div className="relative w-[260px] md:w-[340px] h-[550px] md:h-[720px] bg-[#050505] rounded-[45px] md:rounded-[55px] border-[10px] md:border-[12px] border-[#1a1a1a] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.8)] z-10 overflow-hidden transform -rotate-6 hover:rotate-0 transition-transform duration-700">
                <div className="absolute top-3 md:top-4 left-1/2 -translate-x-1/2 w-[90px] md:w-[120px] h-[25px] md:h-[35px] bg-[#050505] rounded-full z-50" />
                <div className="w-full h-full bg-[#fdfbf7] flex flex-col relative">
                  <div className="h-[50%] w-full relative">
                    <img src="/moodboardbg.png" alt="Portfolio Theme" className="absolute inset-0 w-full h-full object-cover" />
                    <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-zinc-900 to-transparent" />
                  </div>
                  <div className="absolute bottom-0 w-full h-[60%] bg-zinc-900 rounded-t-[30px] md:rounded-t-[40px] flex flex-col items-center text-center px-6 md:px-8 pt-10 md:pt-12 pb-8 md:pb-10 border-t border-zinc-800">
                    <h4 className="font-serif text-2xl md:text-4xl text-[#E5D3B3] mb-3 md:mb-4">Projet "Horizon"</h4>
                    <p className="text-zinc-300/60 text-[10px] md:text-sm font-light leading-relaxed mb-auto">Médiathèque et Tiers-lieu. Semestre 8.</p>
                    
                    <button className="w-full h-12 md:h-14 rounded-full bg-[#E5D3B3] text-zinc-900 font-black text-[10px] md:text-xs uppercase tracking-[0.2em] mb-6 md:mb-8 hover:scale-105 transition-transform">
                      Explorer le projet
                    </button>

                    <div className="text-zinc-500 text-[9px] md:text-[10px] uppercase tracking-widest font-black flex items-center gap-3">
                      <div className="w-6 md:w-8 h-px bg-zinc-700" />
                      Jury dans 14 jours
                      <div className="w-6 md:w-8 h-px bg-zinc-700" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 4 : SITE WEB MOBILE (iPhone inversé & Vidéo)
        ══════════════════════════════════════════════════════════════ */}
        <section id="mobile-site" className="relative py-32 md:py-48 px-6 bg-white overflow-hidden border-t border-zinc-200/50">
          <NoiseOverlay opacity={0.02} />

          <div className="max-w-[1500px] mx-auto flex flex-col-reverse lg:flex-row items-center gap-20 lg:gap-32 relative z-10">

            {/* IPHONE MOCKUP INVERSÉ (AVEC VIDÉO) */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeLeft}
              className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[550px] md:min-h-[800px]">
              <div className="absolute inset-0 bg-amber-900/5 blur-[100px] rounded-full pointer-events-none" />
              
              <div className="relative w-[260px] md:w-[340px] h-[550px] md:h-[720px] bg-[#050505] rounded-[45px] md:rounded-[55px] border-[10px] md:border-[12px] border-[#1a1a1a] shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] z-10 overflow-hidden transform rotate-6 hover:rotate-0 transition-transform duration-700">
                <div className="absolute top-3 md:top-4 left-1/2 -translate-x-1/2 w-[90px] md:w-[120px] h-[25px] md:h-[35px] bg-[#050505] rounded-full z-50" />
                <div className="w-full h-full bg-[#000] relative overflow-hidden flex flex-col">
                  <video src="/demo-mobile.mp4" autoPlay loop muted playsInline className="w-full h-full object-cover" />
                </div>
              </div>
            </motion.div>

            {/* ─── TEXT RIGHT ─── */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
              className="w-full lg:w-1/2">
              
              <motion.div variants={fadeRight} className="mb-10">
                <EditorialBadge>Accès Terrain</EditorialBadge>
              </motion.div>

              <motion.h2 variants={fadeRight}
                className="font-serif text-[clamp(3.5rem,6vw,6rem)] text-zinc-900 leading-[0.9] tracking-tighter mb-10">
                Vos plans. <br />
                <span className="italic text-zinc-400 font-light">Toujours sur vous.</span>
              </motion.h2>

              <motion.p variants={fadeRight} className="text-xl text-zinc-500 leading-relaxed mb-16 max-w-lg font-light">
                Que vous soyez en visite de site, dans le métro ou en atelier maquette, accédez à tous vos documents, cotes et références instantanément sur votre smartphone.
              </motion.p>

              <motion.div variants={stagger} className="flex flex-col border-t border-zinc-200/60">
                {[
                  { icon: Smartphone, title: "Viewer DWG/PDF Rapide", desc: "Consultez vos plans lourds sans latence." },
                  { icon: HardHat, title: "Mode Visite de Site", desc: "Interface contrastée optimisée pour l'extérieur." },
                  { icon: Zap, title: "Synchronisation Cloud", desc: "Vos modifications sur ordinateur sont immédiatement disponibles." },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp} className="group py-6 border-b border-zinc-200/60 flex items-start gap-6 hover:px-4 transition-all duration-500">
                    <item.icon size={24} strokeWidth={1} className="text-zinc-400 mt-1 group-hover:text-amber-800 transition-colors" />
                    <div>
                      <h3 className="font-serif text-2xl text-zinc-900 mb-2">{item.title}</h3>
                      <p className="text-zinc-500 font-light">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 5 : IA CONCEPTION
        ══════════════════════════════════════════════════════════════ */}
        <section id="wedding-ai" className="relative py-32 md:py-48 px-6 bg-zinc-50 text-zinc-900 border-t border-zinc-200/50 overflow-hidden">
          <NoiseOverlay opacity={0.03} />
          <div className="absolute top-[20%] left-[20%] w-[40vw] h-[40vw] bg-white/60 rounded-full blur-[150px]" />
          <div className="absolute bottom-[10%] right-[10%] w-[30vw] h-[30vw] bg-white/40 rounded-full blur-[120px]" />

          <div className="max-w-[1500px] mx-auto relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-100px' }} variants={stagger}
              className="text-center mb-16">
              <motion.div variants={fadeUp} className="mb-10 flex justify-center">
                <EditorialBadge>Intelligence Artificielle</EditorialBadge>
              </motion.div>
              <motion.h2 variants={fadeUp}
                className="font-serif text-[clamp(4rem,8vw,8rem)] text-zinc-900 leading-[0.85] tracking-tighter text-balance mb-12">
                Plus précis. <br />
                <span className="italic text-amber-800 font-light">Plus innovant.</span>
              </motion.h2>

              <motion.p variants={fadeUp} className="max-w-2xl mx-auto text-xl text-zinc-500 font-light leading-relaxed mb-16">
                Notre IA analyse vos projets pour vous aider à rédiger vos notices, vérifier les normes élémentaires et stimuler votre créativité lors des blocages.
              </motion.p>

              {/* AI ICONES RONDES */}
              <motion.div variants={fadeUp} className="flex justify-center items-center gap-6 md:gap-10 mb-24">
                <div className="relative w-24 h-24 md:w-32 md:h-32 bg-white rounded-full border border-zinc-200 shadow-[0_20px_60px_rgba(24,24,27,0.1)] flex items-center justify-center hover:scale-110 transition-transform duration-700 overflow-hidden">
                   <img src="/weddingosai.png" alt="Intelligence Artificielle" className="absolute inset-0 w-full h-full object-cover" />
                </div>
                <div className="relative w-24 h-24 md:w-32 md:h-32 bg-white rounded-full border border-zinc-200 shadow-[0_20px_60px_rgba(24,24,27,0.1)] flex items-center justify-center hover:scale-110 transition-transform duration-700 overflow-hidden">
                   <img src="/aitravel.png" alt="IA Plans" className="absolute inset-0 w-full h-full object-cover" />
                </div>
              </motion.div>

            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8 md:divide-x divide-zinc-200/80 border-t border-zinc-200/80 pt-16">
              {[
                { icon: PenTool, title: "Rédacteur de Notice", desc: "Décrivez votre concept, l'IA génère une première base de texte structurée pour votre plaquette." },
                { icon: Calculator, title: "Estimateur de Surfaces", desc: "Analyse prédictive des ratios s.u./s.h.o.n. pour vérifier votre programme." },
                { icon: ShieldCheck, title: "Audit Normes (Bêta)", desc: "Vérification basique des largeurs de circulation et accès PMR sur vos esquisses." },
                { icon: Brain, title: "Générateur de Concepts", desc: "Bloqué sur un parti pris ? Obtenez des pistes de réflexion basées sur le site." },
                { icon: Globe, title: "Recherche Contextuelle", desc: "L'IA compile les données historiques et géographiques de votre site d'implantation." },
                { icon: Palette, title: "Suggestions Matériaux", desc: "Propose des combinaisons de matériaux en fonction de l'ambiance souhaitée." },
              ].map((col, i) => (
                <motion.div key={i} variants={fadeUp} className="p-6 flex flex-col items-center text-center group">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-sm flex items-center justify-center mb-6 group-hover:-translate-y-2 transition-transform duration-500 border border-zinc-100">
                    <col.icon size={28} strokeWidth={1.5} className="text-amber-800" />
                  </div>
                  <h3 className="font-serif text-3xl text-zinc-900 mb-4">{col.title}</h3>
                  <p className="text-zinc-500 font-light leading-relaxed">{col.desc}</p>
                </motion.div>
              ))}
            </motion.div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 6 : LE FUTUR & HMONP (Image de fond)
        ══════════════════════════════════════════════════════════════ */}
        <section id="post-wedding" className="relative py-32 md:py-48 px-6 text-zinc-50 overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img src="/bali.jpg" alt="Futur Architecte" className="absolute inset-0 w-full h-full object-cover grayscale-[40%]" />
            <div className="absolute inset-0 bg-zinc-900/80" /> {/* Overlay Anthracite pour la lisibilité */}
          </div>
          
          <div className="max-w-[1500px] mx-auto relative z-10 flex flex-col lg:flex-row items-center gap-20 lg:gap-32">
            
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="w-full lg:w-5/12">
              <motion.div variants={fadeLeft} className="mb-10">
                <EditorialBadge><span className="text-white">Futur & Carrière</span></EditorialBadge>
              </motion.div>
              
              <motion.h2 variants={fadeLeft} className="font-serif text-[clamp(3.5rem,6vw,6rem)] text-white leading-[0.9] tracking-tighter mb-10 drop-shadow-lg">
                Nouveau Chapitre. <br />
                <span className="italic text-amber-500 font-light">L'Art de Bâtir.</span>
              </motion.h2>

              <motion.p variants={fadeLeft} className="text-xl text-white/90 leading-relaxed mb-16 max-w-lg font-light drop-shadow-md">
                Le diplôme n'est que le début. Préparez votre HMONP, structurez votre recherche d'emploi et commencez à construire votre réseau professionnel.
              </motion.p>

              <motion.div variants={stagger} className="grid grid-cols-1 gap-8">
                {[
                  { icon: GraduationCap, title: "Suivi HMONP", desc: "Journal de bord pour votre mise en situation professionnelle et suivi du mémoire." },
                  { icon: Briefcase, title: "Candidatures Agences", desc: "CRM personnel pour suivre vos envois de portfolios et relances." },
                  { icon: Building2, title: "Réseau & Concours", desc: "Veille sur les concours jeunes architectes et gestion de vos contacts." },
                ].map((item, i) => (
                  <motion.div key={i} variants={fadeUp} className="flex gap-6 bg-zinc-950/40 p-4 rounded-2xl backdrop-blur-md border border-white/10">
                    <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center flex-shrink-0 text-white">
                      <item.icon size={20} strokeWidth={1.5} />
                    </div>
                    <div>
                      <h3 className="font-serif text-2xl text-white mb-2">{item.title}</h3>
                      <p className="text-white/70 font-light text-sm">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeRight} className="w-full lg:w-7/12 cursor-zoom-in group" onClick={() => setSelectedImage("/apresmariage.png")}>
              <MacWindow className="w-full shadow-2xl border-white/10 ring-0">
                <img src="/apresmariage.png" alt="Interface Carrière Architecte" className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-700" />
              </MacWindow>
            </motion.div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════════════
           SECTION 7 : TARIFS
        ══════════════════════════════════════════════════════════════ */}
        <section id="pricing" className="relative py-32 px-6 bg-white overflow-hidden border-t border-zinc-100">
          <NoiseOverlay opacity={0.02} />
          <div className="max-w-[1200px] mx-auto relative z-10">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="text-center mb-24">
              <motion.div variants={fadeUp} className="mb-6 flex justify-center">
                <EditorialBadge>Investissement</EditorialBadge>
              </motion.div>
              <motion.h2 variants={fadeUp} className="font-serif text-[clamp(3rem,6vw,5rem)] text-zinc-900 leading-[0.9] tracking-tighter mb-6">
                Des tarifs <span className="italic text-zinc-400 font-light">adaptés.</span>
              </motion.h2>
              <motion.p variants={fadeUp} className="text-zinc-500 font-light max-w-xl mx-auto">
                Nous savons que le budget étudiant est serré. Nos outils sont accessibles pour vous accompagner durant vos études.
              </motion.p>
            </motion.div>

            {/* GRILLE DES TARIFS : 2 COLONNES */}
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={stagger} className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              
              {/* PLAN 1 : ÉTUDIANT */}
              <motion.div variants={fadeUp} className="p-10 rounded-[32px] border border-zinc-200 bg-zinc-50 flex flex-col items-center text-center hover:border-zinc-300 transition-colors h-full">
                <h3 className="font-serif text-3xl mb-2 text-zinc-900">Licence / Master</h3>
                <p className="text-zinc-500 font-light text-sm mb-8">Pour les années d'études</p>
                <div className="mb-8"><span className="text-5xl font-light text-zinc-900">9€</span><span className="text-zinc-400">/mois</span></div>
                <ul className="space-y-4 mb-10 text-sm text-zinc-600 font-light flex-1">
                  <li>Gestion 3 projets actifs</li>
                  <li>Portfolio Web basique</li>
                  <li>Matériauthèque personnelle</li>
                  <li>Export PDF HD</li>
                  <li>Accès IA limité</li>
                </ul>
                <a href="/signup" className="w-full py-4 rounded-full border border-zinc-300 text-xs font-black uppercase tracking-widest hover:bg-zinc-900 hover:text-white transition-colors block text-center">Commencer (Gratuit 1 mois)</a>
              </motion.div>

              {/* PLAN 2 : PFE / HMONP / JEUNE PRO */}
              <motion.div variants={fadeUp} className="p-10 rounded-[32px] border-2 border-zinc-900 bg-white flex flex-col items-center text-center shadow-xl relative transform md:-translate-y-4 h-full">
                <div className="absolute -top-4 bg-zinc-900 text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Recommandé PFE & Pro</div>
                <h3 className="font-serif text-3xl mb-2 text-zinc-900">Diplôme & Pro</h3>
                <p className="text-zinc-500 font-light text-sm mb-6">Pour la fin d'études et le lancement</p>
                
                <div className="mb-8"><span className="text-5xl font-light text-zinc-900">19€</span><span className="text-zinc-500">/mois</span></div>

                <ul className="space-y-4 mb-8 text-sm text-zinc-600 font-light flex-1">
                  <li>Projets illimités</li>
                  <li>Portfolio Web Pro personnalisable</li>
                  <li>Outils d'IA avancés (rédaction, normes)</li>
                  <li>Module suivi HMONP</li>
                  <li>Partage sécurisé illimité</li>
                </ul>
                
                <a href="/signup" className="w-full py-4 rounded-full bg-zinc-900 text-white text-xs font-black uppercase tracking-widest hover:bg-amber-800 transition-colors shadow-lg mb-6 block text-center">Activer le plan Pro</a>
                
                <a href="/contact" className="text-[10px] font-bold text-zinc-400 hover:text-zinc-900 underline transition-colors uppercase tracking-wider">
                  Tarif de groupe pour les assos étudiantes
                </a>
              </motion.div>

            </motion.div>
          </div>
        </section>

      </main>

      {/* ══════════════════════════════════════════════════════════════
         FOOTER (Gris Anthracite)
      ══════════════════════════════════════════════════════════════ */}
      <footer className="relative pt-12 pb-8 px-6 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
        <NoiseOverlay opacity={0.04} />

        <div className="max-w-[1500px] mx-auto relative z-10">
          <div className="w-full flex flex-col lg:flex-row justify-between items-center gap-8 lg:gap-4 text-[10px] font-black uppercase tracking-widest text-zinc-500">
            
            <div className="flex-1 flex justify-center lg:justify-start order-3 lg:order-1 mt-4 lg:mt-0">
              <p>© {new Date().getFullYear()} Architect OS. Conçu pour les bâtisseurs.</p>
            </div>

            <div className="flex-none flex justify-center order-1 lg:order-2 opacity-60 hover:opacity-100 transition-opacity filter invert brightness-200">
              <img 
                src="/bannierewospng.png" 
                alt="Bannière Architect OS" 
                className="h-[80px] md:h-[120px] w-auto object-contain" 
              />
            </div>

            <div className="flex-1 flex justify-center lg:justify-end gap-6 md:gap-8 order-2 lg:order-3 flex-wrap">
                <a href="/mentions-legales" className="hover:text-white transition-colors">Mentions Légales</a>
                <a href="/cgv" className="hover:text-white transition-colors">CGV</a>
                <a href="/confidentialite" className="hover:text-white transition-colors">Confidentialité</a>
            </div>
            
          </div>
        </div>
      </footer>
    </div>
  )
}