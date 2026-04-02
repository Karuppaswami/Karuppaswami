// ============================================================
// PORTFOLIO DATA — Update this file with your personal content
// ============================================================

export const personalInfo = {
  name: 'Karuppaswami Kannan',
  title: 'IT Analyst / Application Manager',
  tagline:
    'IT Analyst | Application Lifecycle & Automation | Financial Services | Certified Azure Administrator | DevOps (Kubernetes & CI/CD)',
  emails: ['Karuppaswamiks@gmail.com', 'Karuppaswamikks@gmail.com'],
  // Update the URL below with your actual LinkedIn profile URL
  linkedin: 'https://www.linkedin.com/in/karuppaswami-kannan',
  github: 'https://github.com/Karuppaswami',
  xing: 'https://www.xing.com/profile/Karuppaswami_Kannan/web_profiles',
  // Place your photo as profile.jpg (or .png) in the /public folder
  profilePhoto: '/profile.jpg',
}

// ---- SKILLS ------------------------------------------------

export const skills = {
  programming: [
    { name: 'PowerShell', level: 'Advanced' },
    { name: 'Python', level: 'Intermediate' },
    { name: 'Node.js', level: 'Intermediate' },
    { name: 'Bash', level: 'Advanced' },
    { name: 'SQL', level: 'Advanced' },
    { name: 'XML', level: 'Advanced' },
    { name: 'JSON', level: 'Advanced' },
    { name: 'YAML', level: 'Advanced' },
  ],
  frontend: [
    { name: 'React.js', level: 'Intermediate' },
    { name: 'HTML5', level: 'Advanced' },
    { name: 'CSS3', level: 'Intermediate' },
    { name: 'JavaScript', level: 'Intermediate' },
  ],
  applicationLifecycle: [
    { name: 'Application Lifecycle Management', level: 'Expert' },
    { name: 'Incident Management', level: 'Expert' },
    { name: 'Problem Management', level: 'Expert' },
    { name: 'Change Management', level: 'Expert' },
    { name: 'Release Coordination', level: 'Expert' },
    { name: 'SLA Management', level: 'Expert' },
    { name: 'ITSM', level: 'Expert' },
    { name: 'ITIL', level: 'Expert' },
    { name: 'ITSCM', level: 'Advanced' },
  ],
  databases: [
    { name: 'SQL Server', level: 'Advanced' },
    { name: 'MySQL', level: 'Intermediate' },
    { name: 'MongoDB', level: 'Intermediate' },
    { name: 'PostgreSQL', level: 'Intermediate' },
  ],
  networking: [
    { name: 'Windows Server', level: 'Advanced' },
    { name: 'DNS Zones', level: 'Advanced' },
    { name: 'TLS / Certificates', level: 'Advanced' },
    { name: 'Proxies & Firewalls', level: 'Advanced' },
    { name: 'Failover Cluster', level: 'Advanced' },
    { name: 'VNETs', level: 'Advanced' },
    { name: 'Load Balancer', level: 'Advanced' },
    { name: 'NSG Rules', level: 'Advanced' },
    { name: 'Traffic Manager', level: 'Advanced' },
    { name: 'SSH / SFTP', level: 'Advanced' },
  ],
  devops: [
    { name: 'Terraform', level: 'Advanced' },
    { name: 'Bicep', level: 'Advanced' },
    { name: 'ARM Templates', level: 'Advanced' },
    { name: 'Git', level: 'Advanced' },
    { name: 'Azure DevOps', level: 'Advanced' },
    { name: 'ArgoCD', level: 'Intermediate' },
    { name: 'CI/CD Pipelines', level: 'Advanced' },
    { name: 'Prometheus', level: 'Intermediate' },
    { name: 'GitOps', level: 'Intermediate' },
  ],
  containers: [
    { name: 'Kubernetes', level: 'Advanced' },
    { name: 'Docker', level: 'Advanced' },
    { name: 'Ingress Controllers', level: 'Intermediate' },
    { name: 'Pods & Deployments', level: 'Advanced' },
    { name: 'ReplicaSets', level: 'Intermediate' },
  ],
  cloud: [
    { name: 'Microsoft Azure (AZ-104)', level: 'Advanced' },
    { name: 'AKS', level: 'Advanced' },
    { name: 'Azure Networking', level: 'Advanced' },
    { name: 'Key Vault', level: 'Advanced' },
    { name: 'Azure Monitor', level: 'Advanced' },
    { name: 'IAM / Entra ID', level: 'Advanced' },
  ],
  monitoring: [
    { name: 'Grafana', level: 'Advanced' },
    { name: 'ServiceNow', level: 'Advanced' },
    { name: 'JIRA', level: 'Advanced' },
    { name: 'Apache Airflow', level: 'Intermediate' },
    { name: 'Log Analytics', level: 'Advanced' },
    { name: 'Bloomberg Terminal', level: 'Intermediate' },
    { name: 'Confluence', level: 'Advanced' },
    { name: 'n8n', level: 'Intermediate' },
  ],
  softSkills: [
    'Team Leadership',
    'Agile / Scrum',
    'Problem Solving',
    'Communication',
    'Time Management',
    'Analytical Thinking',
  ],
  governance: [
    { name: 'BaFin Regulation', level: 'Advanced' },
    { name: 'GRC', level: 'Intermediate' },
    { name: 'Risk Management', level: 'Advanced' },
    { name: 'Audit Preparation', level: 'Advanced' },
  ],
  languages: [
    { name: 'English', level: 'Fluent (C1)' },
    { name: 'German', level: 'Intermediate (B1)' },
    { name: 'Tamil', level: 'Native' },
  ],
}

// ---- CERTIFICATIONS ----------------------------------------
// Badge PNG images go in /public/badges/
// Download from: https://learn.microsoft.com/en-us/users/karuppaswamik-5004/transcript

export const certifications = [
  {
    name: 'Microsoft Certified: Azure Administrator Associate',
    type: 'Certificate',
    issuer: 'Microsoft',
    certNumber: 'OEC505-22E760',
    date: 'January 17, 2026',
    expires: 'January 18, 2027',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/karuppaswamik-5004/transcript/dwn8phk128p35z9',
    badgeImage: '/badges/azure-admin-associate.png',
  },
  {
    name: 'AZ-104: Microsoft Azure Administrator',
    type: 'Exam',
    issuer: 'Microsoft',
    certNumber: 'AZ-104',
    date: 'January 17, 2026',
    expires: '',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/karuppaswamik-5004/transcript/dwn8phk128p35z9',
    badgeImage: '/badges/az-104-exam.png',
  },
  {
    name: 'AZ-204: Develop Solutions that use Blob Storage',
    type: 'Trophy',
    issuer: 'Microsoft Learn',
    certNumber: '',
    date: 'January 29, 2026',
    expires: '',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/karuppaswamik-5004/transcript/dwn8phk128p35z9',
    badgeImage: '/badges/az-204-blob.png',
  },
  {
    name: 'Plan Agile with GitHub Projects and Azure Boards',
    type: 'Trophy',
    issuer: 'Microsoft Learn',
    certNumber: '',
    date: 'February 21, 2026',
    expires: '',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/karuppaswamik-5004/transcript/dwn8phk128p35z9',
    badgeImage: '/badges/agile-github-azure-boards.png',
  },
  {
    name: 'Introduction to DevOps',
    type: 'Trophy',
    issuer: 'Microsoft Learn',
    certNumber: '',
    date: 'February 21, 2026',
    expires: '',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/karuppaswamik-5004/transcript/dwn8phk128p35z9',
    badgeImage: '/badges/intro-devops.png',
  },
]

// ---- WORK EXPERIENCE ---------------------------------------

export const workExperience = [
  {
    company: 'NORD/LB Onsite by TCS',
    location: 'Hannover, Germany',
    title: 'IT Analyst',
    duration: 'Oct 2024 – Sep 2025',
    responsibilities: [
      'Led the migration of 2 critical on-premise and cloud applications (Windows Server, MS SQL Server, Linux) into the production environment over a 9-month period by coordinating resources, IIS, Failover Cluster, networks and databases across multiple systems, completed within the planned downtime window with zero production incidents',
      'Monitored application performance and system health using Grafana, ArgoCD, ServiceNow, and Jira, by creating alerts, dashboards and auto deployment and reduce the manual effort by 80%.',
      'Managed Azure infrastructure including Storage Accounts, VNet, Key Vault, Load Balancer, NSG across production and pre-production environments, maintaining consistent availability and compliance.',
      'Created and maintained operational documentation, emergency runbooks, SOPs and knowledge base articles to ensure 100% information transferred to the team, worked in audit-ready service operations.',
      'Improved operational efficiency through automation using Python, PowerShell, SQL and Bash reducing manual effort by 80% and saving over €15,000 per year.',
    ],
  },
  {
    company: 'Tata Consultancy Services',
    location: 'Chennai, India',
    title: 'System Engineer',
    duration: 'Mar 2021 – Sep 2024',
    responsibilities: [
      'Responsible for the operation and stabilisation of more than 17 critical banking applications (including Bloomberg interfaces) by providing 2nd- and 3rd-level support including patch and vulnerability management and Disaster Recovery by providing 99.9% system availability.',
      'Gathered and analysed requirements from business units and product owners; coordinated implementation with internal teams and external service providers within SLA frameworks, handling support requests and incidents independently to maintain service quality and continuity.',
      'Managed full application lifecycle including commissioning and decommissioning of applications, servers, interfaces (XML, SQL, APIs), networks and databases by delivering within agreed timelines.',
      'Successfully delivered more than 80 change requests and 13 major releases in coordination with the Change Advisory Board (CAB) and business stakeholders.',
      'Coordinated change request preparation and release scheduling in a BaFin-regulated environment, ensuring full CAB compliance and zero unplanned outages during release windows.',
    ],
  },
]

// ---- ACHIEVEMENTS ------------------------------------------

export const achievements = [
  {
    title: 'Best Employer Award',
    organisation: 'Tata Consultancy Services',
    year: '2024',
    description:
      'Recognised for taking ownership of a critical application, ensuring successful delivery, and onboarding a new application.',
  },
  {
    title: 'Best Employee — Trading Execution',
    organisation: 'NordLB – TCS',
    year: '2024',
    description:
      'Awarded for taking responsibility of a critical trading execution application, ensuring delivery, and onboarding a new application.',
  },
]

// ---- VOLUNTEER ---------------------------------------------

export const volunteer = [
  {
    organisation: 'NCC (National Cadet Corps)',
    role: 'Cadet',
    duration: '',
    description:
      'Participated in NCC activities, developing discipline, leadership, and teamwork.',
  },
  {
    organisation: 'Junior Red Cross',
    role: 'Volunteer',
    duration: '',
    description:
      'Contributed to community service and humanitarian activities through the Junior Red Cross.',
  },
]

// ---- EDUCATION ---------------------------------------------

export const education = [
  {
    degree: 'Bachelor of Engineering – Mechanical Engineering',
    institution: 'National Engineering College, Kovilpatti, Tamil Nadu, India',
    duration: 'Mar 2015 – Mar 2019',
    courses: '',
  },
]

// ---- PROJECTS ----------------------------------------------

export const projects = [
  {
    name: 'Terraform on Azure — IaC & SRE Frameworks',
    overview:
      'Built reusable Terraform modules and configurations for multiple infrastructure deployments on Microsoft Azure, following Infrastructure as Code and SRE best practices.',
    technologies: ['Terraform', 'YAML', 'Microsoft Azure', 'Docker'],
    githubUrl: 'https://github.com/Karuppaswami/terraform-swami',
    liveUrl: '',
  },
  {
    name: 'Azure Infrastructure with ARM & Bicep',
    overview:
      'Developed infrastructure-as-code using both ARM Templates and Bicep, exploring the technical differences and equivalences of both formats for the same Azure deployment tasks.',
    technologies: ['ARM Templates', 'Bicep', 'Microsoft Azure'],
    githubUrl: 'https://github.com/Karuppaswami/Azure_ARM_Bicep_files',
    liveUrl: '',
  },
  {
    name: 'AKS with Azure DevOps & Kubernetes',
    overview:
      'Developed a Kubernetes mini-project integrating Kubelet, Kubernetes API Server, and Controller Manager via Kube Manifests, deployed to AKS through Azure DevOps pipelines.',
    technologies: ['Docker', 'YAML', 'Kubernetes', 'AKS', 'Azure DevOps', 'Terraform'],
    githubUrl: 'https://github.com/Karuppaswami/Kubernetes_Swami',
    liveUrl: '',
  },
  {
    name: 'My Planner — Daily Activity Monitor',
    overview:
      'A personal productivity web app to plan and track daily activities, helping manage tasks and routines efficiently.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    githubUrl: 'https://github.com/Karuppaswami/my-planner',
    liveUrl: '',
  },
  {
    name: 'Python Projects Collection',
    overview:
      'A collection of Python scripts and projects covering scripting, automation, and general-purpose programming exercises built on Replit.',
    technologies: ['Python'],
    githubUrl: 'https://github.com/Karuppaswami/replit_swami',
    liveUrl: '',
  },
  {
    name: 'Keeper Notes App',
    overview:
      'A React-based notes application inspired by Google Keep, allowing users to create, display, and delete notes with a clean card-based UI.',
    technologies: ['React.js', 'JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Karuppaswami/KeeperProject',
    liveUrl: '',
  },
  {
    name: 'Interactive Drum Kit',
    overview:
      'A web-based interactive drum kit that plays drum sounds on keyboard presses or button clicks, built with vanilla JavaScript and DOM events.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Karuppaswami/Drum_kit',
    liveUrl: '',
  },
  {
    name: 'Dice Game',
    overview:
      'A two-player dice game where each player rolls and the higher number wins, demonstrating JavaScript DOM manipulation and game logic.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    githubUrl: 'https://github.com/Karuppaswami/Dice_Game',
    liveUrl: '',
  },
]

// ---- HOBBIES & INTERESTS -----------------------------------

export const hobbies = [
  {
    icon: '☁️',
    title: 'Cloud & Technology',
    description: 'Exploring new Azure services, building IaC projects, and keeping up with the latest in cloud infrastructure and DevOps.',
  },
  {
    icon: '🌍',
    title: 'Travel & Culture',
    description: 'Experiencing different cultures and places, currently exploring Europe while living and working in Germany.',
  },
  {
    icon: '📚',
    title: 'Learning Languages',
    description: 'Actively learning German (B1 level) to integrate into the local culture, alongside English and Tamil.',
  },
  {
    icon: '🏋️',
    title: 'Fitness & Discipline',
    description: 'Maintaining physical fitness through regular workouts, inspired by the discipline learned during NCC service.',
  },
  {
    icon: '🤝',
    title: 'Community Service',
    description: 'Contributing to community welfare, rooted in volunteer experience with the Junior Red Cross.',
  },
  {
    icon: '🎵',
    title: 'Music',
    description: 'Enjoying and exploring music across different genres as a way to unwind and recharge.',
  },
]
