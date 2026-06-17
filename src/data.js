export const ROLES = [
  'IT Support Technician',
  'Systems Administrator',
  'Fullstack Developer',
  'Linux Enthusiast',
  'Cloud & Network Engineer',
]

// Sept 16, 2025 - current job start
export const JOB_START = new Date('2025-09-16T08:00:00')

export const EXPERIENCE = [
  {
    id: 'e1',
    period: 'Sept 2025 – Present',
    role: 'IT Support Technician',
    company: 'Dairyland East Africa Limited',
    location: 'Nairobi, Kenya (Multi-branch: KE / UG / TZ)',
    bullets: [
      'First & second-line support for Windows 10/11, Microsoft 365, printers and mobile devices across Kenya, Uganda, and Tanzania.',
      'Managed Active Directory, Microsoft Entra ID (Azure AD), GPOs, user provisioning and hybrid identity environments.',
      'Deployed and managed virtual machines using Proxmox VE and Proxmox Backup Server — snapshots, restores, DR.',
      'Designed WireGuard VPN via Sophos Firewall enabling encrypted inter-branch connectivity, replacing insecure remote access.',
      'Administered Debian/Linux servers: package management, cron jobs, shell scripting, and task automation.',
      'Managed NVR/DVR CCTV, biometric attendance (BioTime), IP telephony (Yealink PBX) and KRA eTIMS compliance devices.',
      'Deployed MCP servers supporting AI-assisted IT workflows and enterprise tool integrations.',
      'Led full network infrastructure build-out for new Tilisi Head Office — structured cabling to full commissioning.',
    ],
    tags: ['Windows Server 2019/2022', 'Active Directory', 'Proxmox', 'Sophos Firewall', 'WireGuard VPN', 'Linux/Debian', 'Microsoft 365', 'Dynamics 365 BC', 'SolarWinds', 'Entra ID'],
  },
  {
    id: 'e2',
    period: 'Jun 2025 – Sept 2025',
    role: 'IT Intern',
    company: 'Dairyland East Africa Limited',
    location: 'Nairobi, Kenya',
    bullets: [
      'Provided frontline IT support: password resets, account setup, printer configuration and software installation.',
      'Set up and configured laptops, desktops and peripherals for new and existing staff.',
      'Assisted in network troubleshooting and monitoring under supervision.',
      'Deployed Microsoft 365 and Sophos endpoint protection across staff machines.',
    ],
    tags: ['Microsoft 365', 'Sophos', 'Hardware Setup', 'Active Directory'],
  },
  {
    id: 'e3',
    period: 'Jun 2024 – Nov 2024',
    role: 'IT Technical Support Intern',
    company: 'Machakos County — Dept. of Trade & Industrialisation',
    location: 'Machakos, Kenya',
    bullets: [
      'Maintained IT systems reliability and availability for departmental operations.',
      'Configured and monitored department network, security protocols and database backups.',
      'Contributed to developing and updating internal software tools.',
      'Conducted cybersecurity awareness training covering phishing, social engineering and password hygiene.',
    ],
    tags: ['Networking', 'Cybersecurity', 'Database Admin', 'Software Development'],
  },
]

export const SKILLS = [
  {
    category: 'Infrastructure & Systems',
    items: ['Windows Server 2019/2022', 'Active Directory', 'Microsoft Entra ID', 'Proxmox VE / PBS', 'Debian/Linux', 'Group Policy (GPO)', 'DNS / DHCP', 'File & Print Servers'],
  },
  {
    category: 'Networking & Security',
    items: ['Sophos Firewall', 'WireGuard VPN', 'VLAN / LAN / WAN', 'SolarWinds', 'Wireshark', 'TCP/IP', 'Endpoint Protection', 'MFA & Access Control'],
  },
  {
    category: 'Development',
    items: ['Python', 'Django', 'React.js', 'JavaScript', 'PHP', 'Java', 'PostgreSQL', 'REST APIs', 'Bash Scripting', 'Git / GitHub', 'HTML/CSS'],
  },
  {
    category: 'Enterprise & Cloud',
    items: ['Microsoft 365', 'Dynamics 365 Business Central', 'SharePoint', 'ManageEngine', 'Yealink PBX', 'KRA eTIMS', 'AnyDesk / TeamViewer', 'Biometric Systems (BioTime)'],
  },
]

export const PROJECTS = [
  {
    id: 'p1',
    category: 'Full-Stack',
    name: 'Django E-Commerce Platform',
    description: 'Scalable online store built with Django and PostgreSQL. Features secure payment integration, Redis caching, and a clean admin dashboard for inventory management.',
    stack: ['Python', 'Django', 'PostgreSQL', 'Redis', 'HTML/CSS'],
    github: 'https://github.com/Dancanmutuku',
  },
  {
    id: 'p2',
    category: 'Frontend',
    name: 'React.js Analytics Dashboard',
    description: 'Real-time business metrics visualisation tool using React.js and D3.js. Connects to a Node.js backend to render live data charts, KPI cards and trend analysis.',
    stack: ['React.js', 'Redux', 'D3.js', 'Node.js'],
    github: 'https://github.com/Dancanmutuku',
  },
  {
    id: 'p3',
    category: 'Automation',
    name: 'Server Automation Scripts',
    description: 'Collection of Bash and Ansible scripts for automated server deployment, user provisioning, backup scheduling, and system health monitoring across Linux environments.',
    stack: ['Bash', 'Python', 'Ansible', 'Linux'],
    github: 'https://github.com/Dancanmutuku',
  },
]
