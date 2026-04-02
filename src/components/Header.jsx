import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { HiSun, HiMoon, HiMenu, HiX } from 'react-icons/hi'

const NAV_KEYS = [
  'about', 'skills', 'certifications', 'experience',
  'achievements', 'education', 'projects', 'hobbies', 'contact',
]

export default function Header({ darkMode, onToggleDark }) {
  const { t, i18n } = useTranslation()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'de' : 'en')
  }

  const handleNav = (id) => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 dark:bg-navy-900/90 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="section-container">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="text-lg font-bold text-azure-600 dark:text-azure-400 tracking-tight"
          >
            KK
          </button>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6">
            {NAV_KEYS.map((key) => (
              <button key={key} onClick={() => handleNav(key)} className="nav-link">
                {t(`nav.${key}`)}
              </button>
            ))}
          </nav>

          {/* Controls */}
          <div className="flex items-center gap-2">
            {/* Language toggle */}
            <button
              onClick={toggleLang}
              className="px-2.5 py-1 rounded-md text-xs font-semibold border border-slate-300 dark:border-slate-600 text-slate-700 dark:text-slate-300 hover:border-azure-500 hover:text-azure-600 dark:hover:text-azure-400 transition-colors"
              aria-label="Toggle language"
            >
              {i18n.language === 'en' ? 'DE' : 'EN'}
            </button>

            {/* Dark mode toggle */}
            <button
              onClick={onToggleDark}
              className="p-2 rounded-md text-slate-600 dark:text-slate-300 hover:text-azure-600 dark:hover:text-azure-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label={t(darkMode ? 'theme.light' : 'theme.dark')}
            >
              {darkMode ? <HiSun size={18} /> : <HiMoon size={18} />}
            </button>

            {/* Mobile menu button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="lg:hidden p-2 rounded-md text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle menu"
            >
              {menuOpen ? <HiX size={20} /> : <HiMenu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-700 py-3 bg-white dark:bg-navy-900">
            {NAV_KEYS.map((key) => (
              <button
                key={key}
                onClick={() => handleNav(key)}
                className="block w-full text-left px-4 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-azure-600 dark:hover:text-azure-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                {t(`nav.${key}`)}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
