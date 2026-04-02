import { useTranslation } from 'react-i18next'
import { HiAcademicCap, HiCalendar, HiLocationMarker } from 'react-icons/hi'
import SectionTitle from './SectionTitle'
import { education } from '../data/portfolioData'

export default function Education() {
  const { t } = useTranslation()

  return (
    <section id="education" className="section-padding bg-slate-50 dark:bg-navy-900">
      <div className="section-container">
        <SectionTitle title={t('education.title')} />

        <div className="space-y-6">
          {education.map((edu, i) => (
            <div key={i} className="card p-6 hover:shadow-md transition-shadow flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-azure-100 dark:bg-azure-900/30 flex items-center justify-center flex-shrink-0">
                <HiAcademicCap size={24} className="text-azure-600 dark:text-azure-400" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">
                  {edu.degree}
                </h3>
                <p className="text-sm text-azure-600 dark:text-azure-400 font-medium flex items-center gap-1 mb-1">
                  <HiLocationMarker size={12} />
                  {edu.institution}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1">
                  <HiCalendar size={12} />
                  {edu.duration}
                </p>
                {edu.courses && (
                  <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-700">
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide">
                      {t('education.courses')}:
                    </span>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                      {edu.courses}
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
