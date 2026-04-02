import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { HiArrowDown } from 'react-icons/hi'
import { SiGithub } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { personalInfo } from '../data/portfolioData'

export default function Hero() {
  const { t } = useTranslation()
  const [photoError, setPhotoError] = useState(false)

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-gradient-to-br from-navy-900 via-navy-800 to-slate-900 dark:from-navy-950 dark:via-navy-900 dark:to-slate-950 overflow-hidden"
    >
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Glow accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-azure-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="section-container relative z-10 pt-20 pb-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Text */}
          <div className="flex-1 text-center lg:text-left animate-slide-up">
            <p className="text-azure-400 font-medium mb-3 tracking-wide">
              {t('hero.greeting')}
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
              {personalInfo.name}
            </h1>

            <h2 className="text-xl sm:text-2xl font-semibold text-slate-300 mb-5">
              {personalInfo.title}
            </h2>

            <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-8 max-w-xl lg:max-w-none">
              {personalInfo.tagline}
            </p>

            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button onClick={() => scrollTo('contact')} className="btn-primary">
                {t('hero.cta_contact')}
              </button>
              <button onClick={() => scrollTo('projects')} className="btn-outline">
                {t('hero.cta_projects')}
              </button>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-slate-600 text-slate-300 hover:text-white hover:border-white transition-colors"
                aria-label="GitHub"
              >
                <SiGithub size={18} />
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-slate-600 text-slate-300 hover:text-white hover:border-white transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
            </div>
          </div>

          {/* Profile photo */}
          <div className="flex-shrink-0 animate-fade-in">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-br from-azure-600 to-teal-500 rounded-full opacity-75 blur-sm" />
              <div className={`relative w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 rounded-full overflow-hidden ring-2 ring-azure-500/50 ${photoError ? 'bg-gradient-to-br from-azure-700 to-navy-800 flex items-center justify-center' : ''}`}>
                {photoError ? (
                  <span className="text-white text-4xl font-bold">KK</span>
                ) : (
                  <img
                    src={`${import.meta.env.BASE_URL}${personalInfo.profilePhoto.replace(/^\//, '')}`}
                    alt={personalInfo.name}
                    className="w-full h-full object-cover object-top"
                    onError={() => setPhotoError(true)}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center mt-16">
          <button
            onClick={() => scrollTo('about')}
            className="flex flex-col items-center gap-1 text-slate-500 hover:text-slate-300 transition-colors animate-bounce"
            aria-label={t('hero.scroll_down')}
          >
            <span className="text-xs tracking-widest uppercase">{t('hero.scroll_down')}</span>
            <HiArrowDown size={16} />
          </button>
        </div>
      </div>
    </section>
  )
}
