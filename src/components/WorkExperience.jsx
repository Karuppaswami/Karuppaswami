import { useTranslation } from 'react-i18next'
import { HiLocationMarker, HiCalendar, HiCheckCircle } from 'react-icons/hi'
import SectionTitle from './SectionTitle'
import { workExperience } from '../data/portfolioData'

export default function WorkExperience() {
  const { t } = useTranslation()

  return (
    <section id="experience" className="section-padding bg-white dark:bg-slate-950">
      <div className="section-container">
        <SectionTitle title={t('experience.title')} />

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-slate-200 dark:bg-slate-700 hidden sm:block" />

          <div className="space-y-10">
            {workExperience.map((job, i) => (
              <div key={i} className="relative sm:pl-14">
                {/* Timeline dot */}
                <div className="absolute left-3.5 top-5 w-3 h-3 rounded-full bg-azure-600 ring-4 ring-white dark:ring-slate-950 hidden sm:block -translate-x-1/2" />

                <div className="card p-6 hover:shadow-md transition-shadow">
                  {/* Header */}
                  <div className="flex flex-wrap gap-2 items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                        {job.title}
                      </h3>
                      <p className="text-azure-600 dark:text-azure-400 font-semibold text-sm">
                        {job.company}
                      </p>
                    </div>
                    <div className="flex flex-col items-end gap-1 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1">
                        <HiCalendar size={12} />
                        {job.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <HiLocationMarker size={12} />
                        {job.location}
                      </span>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <h4 className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">
                    {t('experience.responsibilities')}
                  </h4>
                  <ul className="space-y-2">
                    {job.responsibilities.map((item, j) => (
                      <li key={j} className="flex gap-2.5 text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        <HiCheckCircle
                          size={16}
                          className="text-azure-500 flex-shrink-0 mt-0.5"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
