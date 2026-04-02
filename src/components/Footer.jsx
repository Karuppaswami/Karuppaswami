import { useTranslation } from 'react-i18next'
import { SiGithub, SiXing } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import { personalInfo } from '../data/portfolioData'

export default function Footer() {
  const { t } = useTranslation()
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-900 dark:bg-navy-950 text-slate-400 py-10">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="font-semibold text-white mb-1">{personalInfo.name}</p>
            <p className="text-xs">{personalInfo.title}</p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="GitHub"
            >
              <SiGithub size={18} />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href={personalInfo.xing}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors"
              aria-label="XING"
            >
              <SiXing size={18} />
            </a>
          </div>
        </div>

        <div className="border-t border-slate-700/50 mt-6 pt-6 text-center text-xs text-slate-500">
          <p>
            © {year} {personalInfo.name}. {t('footer.rights')}
          </p>
          <p className="mt-1">{t('footer.built_with')}</p>
        </div>
      </div>
    </footer>
  )
}
