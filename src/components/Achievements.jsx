import { useTranslation } from 'react-i18next'
import { HiStar } from 'react-icons/hi'
import SectionTitle from './SectionTitle'
import { achievements } from '../data/portfolioData'

export default function Achievements() {
  const { t } = useTranslation()

  return (
    <section id="achievements" className="section-padding bg-slate-50 dark:bg-navy-900">
      <div className="section-container">
        <SectionTitle title={t('achievements.title')} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {achievements.map((a, i) => (
            <div key={i} className="card p-6 hover:shadow-md transition-shadow flex gap-4">
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                <HiStar size={24} className="text-amber-500 dark:text-amber-400" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">
                    {a.title}
                  </h3>
                  <span className="text-xs bg-amber-100 dark:bg-amber-900/40 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full font-medium">
                    {a.year}
                  </span>
                </div>
                <p className="text-sm text-azure-600 dark:text-azure-400 font-medium mb-2">
                  {a.organisation}
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {a.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
