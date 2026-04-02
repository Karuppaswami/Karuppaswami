import { useTranslation } from 'react-i18next'
import { HiExternalLink } from 'react-icons/hi'
import { SiGithub } from 'react-icons/si'
import SectionTitle from './SectionTitle'
import { projects } from '../data/portfolioData'

const TECH_COLORS = {
  Terraform: 'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  YAML: 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300',
  'Microsoft Azure': 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  Docker: 'bg-sky-100 text-sky-800 dark:bg-sky-900/40 dark:text-sky-300',
  Kubernetes: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/40 dark:text-indigo-300',
  AKS: 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'Azure DevOps': 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300',
  'ARM Templates': 'bg-orange-100 text-orange-800 dark:bg-orange-900/40 dark:text-orange-300',
  Bicep: 'bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300',
}

const defaultChip = 'bg-slate-100 text-slate-700 dark:bg-slate-700 dark:text-slate-300'

export default function Projects() {
  const { t } = useTranslation()

  return (
    <section id="projects" className="section-padding bg-white dark:bg-slate-950">
      <div className="section-container">
        <SectionTitle title={t('projects.title')} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <div
              key={i}
              className="card p-6 flex flex-col gap-4 hover:shadow-md transition-shadow group"
            >
              {/* Title */}
              <h3 className="font-bold text-slate-900 dark:text-white text-base leading-snug group-hover:text-azure-600 dark:group-hover:text-azure-400 transition-colors">
                {project.name}
              </h3>

              {/* Overview */}
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed flex-1">
                {project.overview}
              </p>

              {/* Technologies */}
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-2">
                  {t('projects.technologies')}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className={`px-2 py-0.5 rounded-full text-xs font-medium ${TECH_COLORS[tech] || defaultChip}`}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3 pt-2 border-t border-slate-100 dark:border-slate-700">
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:text-azure-600 dark:hover:text-azure-400 transition-colors"
                  >
                    <SiGithub size={14} />
                    {t('projects.view_github')}
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-azure-600 dark:text-azure-400 hover:underline"
                  >
                    <HiExternalLink size={14} />
                    {t('projects.view_demo')}
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
