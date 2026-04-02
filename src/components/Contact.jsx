import { useTranslation } from 'react-i18next'
import { HiMail } from 'react-icons/hi'
import { SiGithub, SiXing } from 'react-icons/si'
import { FaLinkedin } from 'react-icons/fa'
import SectionTitle from './SectionTitle'
import { personalInfo } from '../data/portfolioData'

export default function Contact() {
  const { t } = useTranslation()

  const links = [
    {
      label: t('contact.linkedin_label'),
      href: personalInfo.linkedin,
      icon: <FaLinkedin size={22} />,
      text: 'Karuppaswami Kannan',
      color: 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800 text-blue-700 dark:text-blue-300',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      label: t('contact.github_label'),
      href: personalInfo.github,
      icon: <SiGithub size={22} />,
      text: 'github.com/Karuppaswami',
      color: 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300',
      iconColor: 'text-slate-700 dark:text-slate-300',
    },
    {
      label: t('contact.xing_label'),
      href: personalInfo.xing,
      icon: <SiXing size={22} />,
      text: 'Karuppaswami_Kannan',
      color: 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300',
      iconColor: 'text-green-600 dark:text-green-400',
    },
  ]

  return (
    <section id="contact" className="section-padding bg-slate-50 dark:bg-navy-900">
      <div className="section-container">
        <SectionTitle title={t('contact.title')} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Email */}
          <div className="card p-6">
            <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-4 flex items-center gap-2">
              <HiMail size={16} />
              {t('contact.email_label')}
            </h3>
            <div className="space-y-2">
              {personalInfo.emails.map((email) => (
                <a
                  key={email}
                  href={`mailto:${email}`}
                  className="block text-azure-600 dark:text-azure-400 hover:underline font-medium break-all"
                >
                  {email}
                </a>
              ))}
            </div>
          </div>

          {/* Social links */}
          <div className="space-y-3">
            {links.map(({ label, href, icon, text, color, iconColor }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex items-center gap-4 p-4 rounded-xl border transition-all hover:shadow-md ${color}`}
              >
                <div className={`flex-shrink-0 ${iconColor}`}>{icon}</div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide opacity-70 mb-0.5">
                    {label}
                  </p>
                  <p className="text-sm font-medium">{text}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
