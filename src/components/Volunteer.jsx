import { useTranslation } from 'react-i18next'
import { HiHeart, HiCalendar } from 'react-icons/hi'
import SectionTitle from './SectionTitle'
import { volunteer } from '../data/portfolioData'

export default function Volunteer() {
  const { t } = useTranslation()

  return (
    <section id="volunteer" className="section-padding bg-white dark:bg-slate-950">
      <div className="section-container">
        <SectionTitle title={t('volunteer.title')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {volunteer.map((v, i) => (
            <div key={i} className="card p-6 hover:shadow-md transition-shadow flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center flex-shrink-0">
                <HiHeart size={22} className="text-rose-500 dark:text-rose-400" />
              </div>
              <div>
                <h3 className="font-bold text-slate-900 dark:text-white text-base mb-0.5">
                  {v.organisation}
                </h3>
                <p className="text-sm text-azure-600 dark:text-azure-400 font-medium mb-1">
                  {v.role}
                </p>
                {v.duration && (
                  <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mb-2">
                    <HiCalendar size={12} />
                    {v.duration}
                  </p>
                )}
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {v.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
