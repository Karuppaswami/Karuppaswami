import { useTranslation } from 'react-i18next'
import SectionTitle from './SectionTitle'

const stats = [
  { value: '4.5+', label: 'Years Experience' },
  { value: '17+', label: 'Applications Managed' },
  { value: '80+', label: 'Change Requests' },
  { value: '99.9%', label: 'System Availability' },
]

export default function About() {
  const { t } = useTranslation()

  return (
    <section
      id="about"
      className="section-padding bg-slate-50 dark:bg-navy-900"
    >
      <div className="section-container">
        <SectionTitle title={t('about.title')} />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Text */}
          <div className="lg:col-span-3">
            <ul className="space-y-4">
              {t('about.bullets', { returnObjects: true }).map((bullet, i) => (
                <li key={i} className="flex gap-3 text-slate-700 dark:text-slate-300 leading-relaxed text-base">
                  <span className="mt-2 flex-shrink-0 w-2 h-2 rounded-full bg-azure-500" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div className="lg:col-span-2 grid grid-cols-2 gap-4">
            {stats.map(({ value, label }) => (
              <div
                key={label}
                className="card p-5 text-center hover:shadow-md transition-shadow"
              >
                <div className="text-3xl font-extrabold text-azure-600 dark:text-azure-400 mb-1">
                  {value}
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400 font-medium leading-tight">
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
