'use client'

import { useState, useEffect } from 'react'
import CybercabVehicleIcon from './vehicle-icon'
import { QuizletGravityCard, SwarmInterestCard } from './project-cards'
import projectStyles from './project-cards.module.css'
import typography from './typography.module.css'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Car, 
  Zap, 
  Shield, 
  Palette, 
  Lightbulb, 
  Linkedin, 
  GraduationCap,
  Trophy,
  Heart,
  Mail,
  Music,
  ChevronDown,
  ArrowUpRight
} from 'lucide-react'
import Image from 'next/image'
import { toast } from '@/hooks/use-toast'

// Custom X (Twitter) brand icon
const XTwitterIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M18.244 2.25h3.308l-7.347 8.388L22.5 21.75h-6.727l-5.376-6.939-6.163 6.939H2.25l7.84-8.958L2.25 2.25h6.727l4.91 6.347 5.357-6.347zm-1.143 17.39h1.836L7.17 4.36H5.17l11.931 15.28z"/>
  </svg>
)

// Custom Instagram brand icon — full viewBox (no crop) so nothing is clipped; same size as other social icons below
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-10.405a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
  </svg>
)

// Custom TikTok brand icon
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.71a8.16 8.16 0 0 0 3.76.93V6.19a4.81 4.81 0 0 1-0-.5z"/>
  </svg>
)

// Custom YouTube brand icon
const YouTubeIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
  </svg>
)

// Animation variants
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
}

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
}

// Social links data
const socialLinks = [
  { 
    name: 'X', 
    icon: XTwitterIcon, 
    href: 'https://x.com/MarkoSaraf2004',
  },
  { 
    name: 'LinkedIn', 
    icon: Linkedin, 
    href: 'https://ch.linkedin.com/in/marko-sarafijanovic-60707923b',
  },
  { 
    name: 'Instagram', 
    icon: InstagramIcon, 
    href: 'https://www.instagram.com/markosarafijanovic',
  },
  { 
    name: 'TikTok', 
    icon: TikTokIcon, 
    href: 'https://www.tiktok.com/@markosarafijanovic',
  },
  { 
    name: 'YouTube', 
    icon: YouTubeIcon, 
    href: 'https://www.youtube.com/@TesIaCH',
  },
  { 
    name: 'Email', 
    icon: Mail, 
    href: '',
    email: 'marko.sarafijanovic@gmail.com',
  }
]

// Interests data
const interests = [
  {
  icon: Heart,
  title: 'Teaching Children',
  description: 'Passionate about educating and inspiring young minds.',
  gradient: 'from-[#F43F5E] to-[#FB7185]'
  },
  {
    icon: Zap,
    title: 'Full Self-Driving',
    description: 'Advocating for Tesla FSD approval in Switzerland and Europe.',
    gradient: 'from-[#2AABEE] to-[#4DC4F2]'
  },
  {
    icon: Shield,
    title: 'Safety Statistics',
    description: 'Analyzing safety data to understand autonomous driving benefits.',
    gradient: 'from-[#10B981] to-[#34D399]'
  },
  {
    icon: CybercabVehicleIcon,
    title: 'Tesla Vehicles',
    description: 'Passionate about Tesla\'s innovative electric vehicles.',
    gradient: 'from-[#86713e] to-[#a58e55]'
  },
  {
    icon: Palette,
    title: 'Tech Design',
    description: 'Appreciation for elegant design and safety in technology products.',
    gradient: 'from-[#8B5CF6] to-[#A78BFA]'
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    description: 'Exploring and promoting new technologies such as sustainable transportation and autonomous transport.',
    gradient: 'from-[#F59E0B] to-[#FBBF24]'
  },
  {
    icon: Trophy,
    title: 'Tennis',
    description: 'Member of Tennis Club Adliswil (TCA). Playing tennis since childhood.',
    gradient: 'from-[#EC4899] to-[#F472B6]'
  },
  {
    icon: Music,
    title: 'Music',
    description: "I’ve played guitar since childhood, and I enjoy listening to music and singing along.",
    gradient: 'from-[#06B6D4] to-[#22D3EE]'
  }
]

export default function Home() {
  const currentYear = new Date().getFullYear()
  const [isLoading, setIsLoading] = useState(true)
  const [showContent, setShowContent] = useState(false)

  useEffect(() => {
    // After loading animation completes, start the reveal
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 1500)

    const contentTimer = setTimeout(() => {
      setShowContent(true)
    }, 1600)

    return () => {
      clearTimeout(timer)
      clearTimeout(contentTimer)
    }
  }, [])


  const handleEmailClick = (e: React.MouseEvent<HTMLAnchorElement>, email: string) => {
    e.preventDefault()
    
    navigator.clipboard.writeText(email).then(() => {
      toast({
        title: 'Email copied!',
        description: `${email} has been copied to your clipboard.`,
        duration: 3000,
      })
    }).catch(() => {
      const textArea = document.createElement('textarea')
      textArea.value = email
      textArea.style.position = 'fixed'
      textArea.style.left = '-999999px'
      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()
      
      try {
        document.execCommand('copy')
        toast({
          title: 'Email copied!',
          description: `${email} has been copied to your clipboard.`,
          duration: 3000,
        })
      } catch {
        toast({
          title: 'Could not copy email',
          description: `Please manually copy: ${email}`,
          duration: 5000,
        })
      }
      
      document.body.removeChild(textArea)
    })
  }

  return (
    <>
      <style>{`
        @font-face {font-family:RobotaxiHome;src:url('/cybercab/artwork/UniversalSans-Text-Regular-430.ttf') format('truetype');font-display:swap;}
        .pale-home {font-family:RobotaxiHome,Arial,sans-serif;background:#e5e5e7!important;} .pale-home a[href^="/Why-allow"] {font-family:var(--font-geist-sans),Arial,sans-serif;}
        .pale-home a[href="/cybercab-autoshow-zurich"]{background:#171819;border-color:#ded1a0;}
        .pale-home a[href="/cybercab-autoshow-zurich"]>span:last-child{background:#e5d79e;color:#171819;}
        .pale-home a[href="/cybercab-autoshow-zurich"] h2 span,.pale-home a[href="/cybercab-autoshow-zurich"] div>span{color:#e5d79e;}
        .pale-home [role="img"][aria-label="Robotaxi"]{background:#e5d79e;}
        .pale-home [class*="text-[#86713e]"]{color:#86713e;}
        .pale-home [class*="from-[#86713e]"][class*="bg-clip-text"]{background:none;color:#86713e;}

        .pale-home .blur-3xl,.pale-home .blur-xl {display:none;}
        
        .pale-home .rounded-3xl {border-radius:14px;}
        
        .pale-home-car {width:200px;height:140px;object-fit:contain;flex-shrink:0;}
        @media(max-width:1100px){.pale-home-car{width:150px;height:115px;}}
        @media(max-width:640px){.pale-home-car{width:100%;height:190px;}}
      `}</style>
      {/* JSON-LD Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Marko Sarafijanovic",
            "image": "https://marko-sarafijanovic.com/marko-profile.png?v=20261107",
            "jobTitle": "Primary School Teacher",
            "worksFor": {
              "@type": "EducationalOrganization",
              "name": "Pädagogische Hochschule Zürich (PHZH)"
            },
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Zurich",
              "addressCountry": "Switzerland"
            },
            "description": "Substitute teacher in primary school passionate about teaching maths and languages. Tesla enthusiast and Full Self-Driving advocate studying at PHZH Zurich.",
            "sameAs": [
              "https://x.com/MarkoSaraf2004",
              "https://ch.linkedin.com/in/marko-sarafijanovic-60707923b",
              "https://www.instagram.com/markosarafijanovic",
              "https://www.tiktok.com/@markosarafijanovic",
              "https://www.youtube.com/@TesIaCH"
            ],
            "knowsAbout": [
              "Primary Education",
              "Teaching Maths",
              "Teaching Languages",
              "Tesla Vehicles",
              "Full Self-Driving Technology",
              "Electric Vehicles",
              "Technology Design",
              "Tennis",
              "Tennis Club Adliswil",
              "TCA"
            ],
            "homeLocation": {
              "@type": "Place",
              "address": {
                "@type": "PostalAddress",
                "addressLocality": "Adliswil",
                "addressRegion": "Zurich",
                "addressCountry": "Switzerland"
              }
            }
          })
        }}
      />
      
      {/* Intro screen with centered profile - fades out */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            className="fixed inset-0 z-[100] bg-gradient-to-br from-slate-50 via-white to-slate-100 flex items-center justify-center"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex flex-col items-center"
            >
              <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden border-4 border-white shadow-2xl shadow-slate-300/50 mb-5">
                <Image
                  src="/marko-profile.png?v=20261107"
                  alt="Marko Sarafijanovic"
                  width={112}
                  height={112}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
              <motion.h1
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="text-2xl md:text-3xl font-bold text-slate-800 mb-3"
              >
                Marko Sarafijanovic
              </motion.h1>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="h-1 w-28 bg-gradient-to-r from-[#86713e] to-[#a58e55] rounded-full"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Main content with circle reveal animation */}
      <div 
        className="pale-home min-h-screen bg-[#e5e5e7] text-slate-900 overflow-x-hidden transition-all duration-[2000ms] ease-out"
        style={{
          clipPath: showContent ? 'circle(150% at 50vw 50vh)' : 'circle(0% at 50vw 50vh)'
        }}
      >
      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-[#86713e]/10 to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-[#86713e]/5 to-transparent rounded-full blur-3xl" />
        <div className="absolute top-1/2 left:1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-slate-200/50 to-slate-100/30 rounded-full blur-3xl" />
      </div>

      {/* Main Content */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 pt-[13.4px] pb-8 md:py-16">
        
        {/* FSD Banner */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-[13.4px] md:mb-6 grid grid-cols-1 md:grid-cols-2 gap-[10.72px] md:gap-4"
        >
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.01 }}
            className="will-change-transform h-full"
          >
            <a
              href="/Why-allow-Tesla-FSD-Supervised"
              className="flex h-full items-center justify-center w-full bg-gradient-to-r from-[#2AABEE] via-[#3498db] to-[#4DC4F2] text-white py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center justify-center gap-3">
                <span className="text-lg md:text-xl font-semibold group-hover:text-white/90 transition-colors">
                  Why approve Tesla FSD (Supervised)?
                </span>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  }}
                >
                  <ChevronDown className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
                </motion.div>
              </div>
            </a>
          </motion.div>
          <motion.div
            initial={{ y: -6 }}
            animate={{ y: [-6, 0, -6] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut"
            }}
            whileHover={{ scale: 1.01 }}
            className="will-change-transform h-full"
          >
            <a
              href="/Why-allow-Tesla-Assisted-Driving-TAD"
              className="flex h-full items-center justify-center w-full bg-gradient-to-r from-[#2AABEE] via-[#3498db] to-[#4DC4F2] text-white py-4 px-6 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group cursor-pointer"
            >
              <div className="flex items-center justify-center gap-3">
                <span className="text-lg md:text-xl font-semibold group-hover:text-white/90 transition-colors">
                  Why approve Tesla Assisted Driving (TAD)?
                </span>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatType: "reverse",
                    ease: "easeInOut"
                  }}
                >
                  <ChevronDown className="w-5 h-5 text-white/80 group-hover:text-white transition-colors" />
                </motion.div>
              </div>
            </a>
          </motion.div>
        </motion.div>

        <QuizletGravityCard design="pale" />

        {/* Hero Section - Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-12">
          
          {/* Profile Card - Large */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="md:col-span-2 relative rounded-3xl overflow-hidden bg-white/80 border border-slate-200/80 shadow-xl shadow-slate-200/50 p-6 md:p-10"
          >
            <div className="flex flex-col md:flex-row items-center md:items-start gap-3 md:gap-10">
              {/* Profile Image */}
              <div className="relative flex-shrink-0">
                <div className="absolute inset-0 bg-gradient-to-br from-[#86713e] to-[#a58e55] rounded-2xl blur-xl opacity-30" />
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden border-4 border-white shadow-xl shadow-[#86713e]/20">
                  <Image
                    src="/marko-profile.png?v=20261107"
                    alt="Marko Sarafijanovic"
                    fill
                    sizes="(max-width: 768px) 128px, 160px"
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
              
              {/* Name & Tagline */}
              <div className="text-center md:text-left flex-1">
                <motion.h2 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 tracking-tight"
                >
                  <span className="bg-gradient-to-r from-slate-900 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                    Marko Sarafijanovic
                  </span>
                </motion.h2>
                
                <motion.p 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.3 }}
                  className="text-xl md:text-2xl text-[#86713e] font-semibold mb-4"
                >
                  Substitute Primary School Teacher in Zurich
                </motion.p>
              </div>
            </div>
          </motion.div>

          {/* Education Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative rounded-3xl overflow-hidden bg-white/80 border border-slate-200/80 shadow-lg shadow-slate-200/50 p-6 flex flex-col justify-center hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center gap-4 mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#10B981] to-[#34D399] flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-800">Education</h3>
            </div>
            <p className="text-slate-500 text-sm mb-2">Pädagogische Hochschule Zürich (PHZH)</p>
            <p className="text-[#10B981] font-medium text-sm">Primary Teacher Education Degree Program 2024-2029</p>
          </motion.div>
        </section>

        <a
          href="/cybercab-autoshow-zurich"
          className={`${typography.text} cybercab-home-link group relative mb-8 flex flex-col gap-6 overflow-hidden rounded-3xl border border-[#e5d79e]/50 bg-[#111111] p-7 text-white shadow-xl shadow-[#e5d79e]/10 transition-shadow hover:shadow-[#e5d79e]/25 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e5d79e] sm:flex-row sm:items-center sm:justify-between md:p-9`}
        >

          <div className="relative">
            <span className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5d79e]">
              <span aria-label="Robotaxi" role="img" className="mr-2 inline-block h-8 w-24 shrink-0 bg-[#e5d79e]" style={{ maskImage: 'url(/cybercab/robotaxi-logo.png)', maskSize: 'contain', maskPosition: 'center', maskRepeat: 'no-repeat', WebkitMaskImage: 'url(/cybercab/robotaxi-logo.png)', WebkitMaskSize: 'contain', WebkitMaskPosition: 'center', WebkitMaskRepeat: 'no-repeat' }} />
              CYBERCAB TOUR
            </span>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Cybercab <span className="text-[#e5d79e]">@ Auto Zürich</span></h2>
            <p className="mt-3 text-sm text-white/65">5–8 November 2026 · Auto Zürich</p>
          </div>
          <img src="/cybercab/artwork/CybercabSide_light.png" alt="Cybercab render from the Robotaxi app" className="pale-home-car" />
          <span className="relative flex shrink-0 items-center gap-3 self-start rounded-full bg-[#e5d79e] px-5 py-3 font-semibold text-[#111111] sm:self-center">View Cybercab <ArrowUpRight size={20} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
          <img className="mobile-title-car" src="/cybercab/artwork/CybercabSide_light.png" alt="" aria-hidden="true" />
        </a>

        <style>{`.mobile-title-car{display:none}@media(max-width:640px){.cybercab-home-link{padding:16px 20px;gap:10px;margin-bottom:20px}.cybercab-home-link h2{font-size:20px;line-height:1.35}.cybercab-home-link .mobile-title-car{display:block;position:absolute;right:20px;bottom:9px;width:110px;height:55px;object-fit:contain;margin:0}.cybercab-home-link .gold-home-car,.cybercab-home-link .pale-home-car{display:none}.cybercab-home-link>span{padding:8px 16px;font-size:14px}.cybercab-home-link p{font-size:12px;margin-top:8px}}`}</style>

        {/* About & Socials Section - Bento Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-8 md:mb-12">
          
          {/* About Card */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative rounded-3xl overflow-hidden bg-white/80 border border-slate-200/80 shadow-lg shadow-slate-200/50 p-6 md:p-8 hover:shadow-xl transition-shadow"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              <span className="bg-gradient-to-r from-[#86713e] to-[#a58e55] bg-clip-text text-transparent">
                About Me
              </span>
            </h2>
            <p className="text-slate-600 leading-relaxed mb-4">
              I&apos;m a <span className="text-[#86713e] font-semibold">substitute teacher</span> in primary school. I love teaching <span className="text-slate-800 font-semibold">maths</span> and <span className="text-slate-800 font-semibold">languages</span> the most. Besides German, I teach <span className="text-slate-800 font-semibold">English</span> and <span className="text-slate-800 font-semibold">French</span>. I have a C1 diploma in English and a C1 diploma in French is pending.
            </p>
            <p className="text-slate-600 leading-relaxed">
              I&apos;m also a passionate advocate for <span className="text-slate-800 font-semibold">Tesla</span> and{' '}
              <span className="text-[#86713e] font-semibold">Full Self-Driving technology</span>. My enthusiasm lies in analyzing safety statistics and debunking media myths about emerging technologies, 
              while following the expansion of FSD to Europe.
            </p>
          </motion.div>

          {/* Social Links Card */}
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="relative rounded-3xl overflow-hidden bg-white/80 border border-slate-200/80 shadow-lg shadow-slate-200/50 p-6 md:p-8 hover:shadow-xl transition-shadow"
          >
            <h2 className="text-2xl md:text-3xl font-bold mb-6">
              <span className="bg-gradient-to-r from-slate-800 to-slate-500 bg-clip-text text-transparent">
                Socials
              </span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.email ? '#' : social.href}
                  target={social.email ? undefined : '_blank'}
                  rel={social.email ? undefined : 'noopener noreferrer'}
                  onClick={social.email ? (e) => handleEmailClick(e, social.email!) : undefined}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 hover:bg-[#e5d79e]/15 hover:border-[#e5d79e]/60 hover:shadow-[0_0_22px_rgba(229,215,158,0.35)] focus-visible:bg-[#e5d79e]/15 focus-visible:border-[#e5d79e]/60 focus-visible:shadow-[0_0_22px_rgba(229,215,158,0.35)] transition-all duration-300 group cursor-pointer`}
                >
                  <social.icon className={`w-5 h-5 flex-shrink-0 text-[#86713e] group-hover:text-[#86713e] transition-colors`} />
                  <span className="text-sm font-medium text-slate-600 group-hover:text-slate-800 transition-colors">
                    {social.name}
                  </span>
                </motion.a>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Interests Section - Bento Grid */}
        <section className="mb-8 md:mb-12">
          <motion.div 
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={fadeInUp}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="bg-gradient-to-r from-slate-800 to-slate-500 bg-clip-text text-transparent">
                Interests & Passions
              </span>
            </h2>
            <p className="text-slate-500 text-lg">
              Exploring technology, design, and innovation
            </p>
          </motion.div>

          <motion.div
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6"
          >
            <SwarmInterestCard design="pale" />
            {interests.map((interest, index) => (
              <motion.div
                key={interest.title}
                variants={fadeInUp}
                data-design="pale"
                transition={{ type: "spring", stiffness: 300 }}
                className={`${projectStyles.interestHover} ${interest.title === 'Tesla Vehicles' || interest.title === 'Full Self-Driving' ? typography.text : ''} relative rounded-2xl overflow-hidden bg-white/80 border border-slate-200/80 shadow-lg shadow-slate-200/50 p-5 md:p-6 cursor-pointer group ${
                  index === 0 ? 'md:col-span-2 md:row-span-1' : ''
                }`}
              >
                <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl bg-gradient-to-br ${interest.gradient} flex items-center justify-center mb-3 shadow-lg`}>
                  <interest.icon className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <h3 className="text-base md:text-lg font-bold text-slate-800 mb-1 md:mb-2">{interest.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed hidden md:block">{interest.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </section>

        {/* Footer */}
        <footer className="relative py-8 border-t border-slate-200">
          <div className="text-center">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-slate-400 text-sm"
            >
              &copy; {currentYear} Marko Sarafijanovic. All rights reserved.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-slate-400 text-xs mt-2"
            >
              Primary School Teacher | Tesla Enthusiast | Tech & Design
            </motion.p>
          </div>
        </footer>
      </main>
      </div>
    </>
  )
}
