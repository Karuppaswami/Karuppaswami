import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import {
  SiPython, SiNodedotjs, SiGnubash,
  SiReact, SiHtml5, SiCss, SiJavascript,
  SiTerraform, SiGit, SiArgo, SiPrometheus,
  SiDocker, SiKubernetes,
  SiGrafana, SiJira, SiApacheairflow, SiConfluence,
  SiMysql, SiMongodb, SiPostgresql,
} from 'react-icons/si'
import { VscTerminalPowershell, VscAzure, VscAzureDevops } from 'react-icons/vsc'
import { DiWindows } from 'react-icons/di'
import { FaDatabase } from 'react-icons/fa'
import SectionTitle from './SectionTitle'
import { skills } from '../data/portfolioData'

const ICON_MAP = {
  'PowerShell': VscTerminalPowershell,
  'Python': SiPython,
  'Node.js': SiNodedotjs,
  'Bash': SiGnubash,
  'React.js': SiReact,
  'HTML5': SiHtml5,
  'CSS3': SiCss,
  'JavaScript': SiJavascript,
  'Terraform': SiTerraform,
  'Git': SiGit,
  'Azure DevOps': VscAzureDevops,
  'ArgoCD': SiArgo,
  'Prometheus': SiPrometheus,
  'Docker': SiDocker,
  'Kubernetes': SiKubernetes,
  'Microsoft Azure (AZ-104)': VscAzure,
  'AKS': VscAzure,
  'Azure Networking': VscAzure,
  'Key Vault': VscAzure,
  'Azure Monitor': VscAzure,
  'IAM / Entra ID': VscAzure,
  'Grafana': SiGrafana,
  'JIRA': SiJira,
  'Apache Airflow': SiApacheairflow,
  'Confluence': SiConfluence,
  'SQL Server': FaDatabase,
  'MySQL': SiMysql,
  'MongoDB': SiMongodb,
  'PostgreSQL': SiPostgresql,
  'Windows Server': DiWindows,
}

const LEVEL_CLASS = {
  Expert: 'level-expert',
  Advanced: 'level-advanced',
  Intermediate: 'level-intermediate',
  Beginner: 'level-beginner',
}

function SkillCard({ name, level, t }) {
  const Icon = ICON_MAP[name]
  const levelKey = level?.toLowerCase()
  return (
    <div className="card p-3 flex items-center gap-3 hover:shadow-md transition-shadow group">
      {Icon ? (
        <div className="w-8 h-8 flex items-center justify-center text-azure-600 dark:text-azure-400 flex-shrink-0 text-xl">
          <Icon />
        </div>
      ) : (
        <div className="w-8 h-8 flex items-center justify-center rounded bg-azure-600/10 dark:bg-azure-600/20 flex-shrink-0">
          <span className="text-azure-600 dark:text-azure-400 text-xs font-bold">
            {name.charAt(0)}
          </span>
        </div>
      )}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 dark:text-slate-200 truncate">{name}</p>
        {level && (
          <span className={`skill-badge mt-0.5 ${LEVEL_CLASS[level] || 'level-beginner'}`}>
            {t(`skills.levels.${levelKey}`, level)}
          </span>
        )}
      </div>
    </div>
  )
}

const CATEGORIES = [
  { key: 'cloud', dataKey: 'cloud' },
  { key: 'devops', dataKey: 'devops' },
  { key: 'containers', dataKey: 'containers' },
  { key: 'applicationLifecycle', dataKey: 'applicationLifecycle' },
  { key: 'programming', dataKey: 'programming' },
  { key: 'frontend', dataKey: 'frontend' },
  { key: 'databases', dataKey: 'databases' },
  { key: 'networking', dataKey: 'networking' },
  { key: 'monitoring', dataKey: 'monitoring' },
  { key: 'governance', dataKey: 'governance' },
]

export default function Skills() {
  const { t } = useTranslation()
  const [active, setActive] = useState('cloud')

  const currentSkills = skills[active] || []

  return (
    <section id="skills" className="section-padding bg-white dark:bg-slate-950">
      <div className="section-container">
        <SectionTitle title={t('skills.title')} />

        {/* Category tabs — horizontal scroll on mobile */}
        <div className="flex gap-2 flex-wrap mb-8">
          {CATEGORIES.map(({ key }) => (
            <button
              key={key}
              onClick={() => setActive(key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                active === key
                  ? 'bg-azure-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {t(`skills.categories.${key}`)}
            </button>
          ))}
        </div>

        {/* Skill cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-10">
          {currentSkills.map((skill) => (
            <SkillCard key={skill.name} name={skill.name} level={skill.level} t={t} />
          ))}
        </div>

        {/* Soft skills */}
        <div className="card p-6">
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-4">
            {t('skills.categories.softSkills')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {skills.softSkills.map((s) => (
              <span
                key={s}
                className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-sm font-medium"
              >
                {s}
              </span>
            ))}
          </div>
        </div>

        {/* Spoken languages */}
        <div className="card p-6 mt-4">
          <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide mb-4">
            {t('skills.categories.languages')}
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills.languages.map(({ name, level }) => (
              <div
                key={name}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-azure-600/5 dark:bg-azure-600/10 border border-azure-200 dark:border-azure-800"
              >
                <span className="font-semibold text-slate-800 dark:text-slate-200 text-sm">{name}</span>
                <span className="text-azure-600 dark:text-azure-400 text-xs">{level}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
