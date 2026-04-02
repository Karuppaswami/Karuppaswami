import { useTranslation } from 'react-i18next'
import SectionTitle from './SectionTitle'
import { hobbies } from '../data/portfolioData'

export default function Hobbies() {
  const { t } = useTranslation()

  return (
    <section
      id="hobbies"
      className="section-padding bg-slate-50 dark:bg-navy-900"
    >
      <div className="section-container">
        <SectionTitle title={t('hobbies.title')} />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hobbies.map(({ icon, title, description }) => (
            <div
              key={title}
              className="card p-6 flex gap-4 hover:shadow-md transition-shadow"
            >
              <span className="text-3xl flex-shrink-0">{icon}</span>
              <div>
                <h3 className="font-semibold text-slate-800 dark:text-slate-100 mb-1">
                  {title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
