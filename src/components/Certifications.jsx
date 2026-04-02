import { useTranslation } from 'react-i18next'
import { HiExternalLink } from 'react-icons/hi'
import { VscAzure } from 'react-icons/vsc'
import SectionTitle from './SectionTitle'
import { certifications } from '../data/portfolioData'

export default function Certifications() {
  const { t } = useTranslation()

  return (
    <section id="certifications" className="section-padding bg-slate-50 dark:bg-navy-900">
      <div className="section-container">
        <SectionTitle title={t('certifications.title')} />

        {certifications.length === 0 ? (
          <div className="card p-10 text-center">
            <VscAzure size={40} className="mx-auto text-azure-400 dark:text-azure-500 mb-4" />
            <p className="text-slate-500 dark:text-slate-400 mb-1">
              {t('certifications.placeholder')}
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 font-mono">
              {t('certifications.add_hint')}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {certifications.map((cert, i) => (
              <div key={i} className="card p-5 hover:shadow-md transition-shadow flex flex-col gap-4">
                {/* Badge image */}
                <div className="flex justify-center">
                  <img
                    src={cert.badgeImage}
                    alt={cert.name}
                    className="w-24 h-24 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none'
                      e.target.nextSibling.style.display = 'flex'
                    }}
                  />
                  <div className="w-24 h-24 rounded-full bg-azure-600/10 items-center justify-center hidden">
                    <VscAzure size={36} className="text-azure-600 dark:text-azure-400" />
                  </div>
                </div>

                {/* Details */}
                <div className="text-center flex-1">
                  <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium mb-2 ${
                    cert.type === 'Certificate'
                      ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300'
                      : cert.type === 'Exam'
                      ? 'bg-blue-100 dark:bg-blue-900/40 text-blue-700 dark:text-blue-300'
                      : 'bg-teal-100 dark:bg-teal-900/40 text-teal-700 dark:text-teal-300'
                  }`}>
                    {cert.type}
                  </span>
                  <h3 className="font-semibold text-slate-800 dark:text-slate-100 text-sm leading-snug mb-1">
                    {cert.name}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-0.5">
                    {cert.issuer} · {cert.date}
                  </p>
                  {cert.certNumber && (
                    <p className="text-xs font-mono text-slate-400 dark:text-slate-500">
                      #{cert.certNumber}
                    </p>
                  )}
                  {cert.expires && (
                    <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">
                      Expires: {cert.expires}
                    </p>
                  )}
                </div>

                {/* Verify button */}
                {cert.verifyUrl && (
                  <a
                    href={cert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-1.5 text-xs font-medium text-azure-600 dark:text-azure-400 hover:underline"
                  >
                    {t('certifications.verify')}
                    <HiExternalLink size={12} />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
