import { useEffect, useState } from 'react'
import {
  ArrowRight,
  Award,
  Boxes,
  BriefcaseBusiness,
  Cloud,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  ShieldCheck,
  Terminal,
  X,
} from 'lucide-react'

const navItems = [
  ['About', 'about'],
  ['Expertise', 'expertise'],
  ['Experience', 'experience'],
  ['Projects', 'projects'],
  ['Education', 'education'],
] as const

const expertise = [
  {
    title: 'Cloud Platforms',
    items: ['Microsoft Azure', 'Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)'],
  },
  {
    title: 'Infrastructure as Code',
    items: ['Terraform'],
  },
  {
    title: 'Containers',
    items: ['Docker', 'Kubernetes', 'Helm'],
  },
  {
    title: 'CI/CD',
    items: ['GitHub Actions', 'Azure DevOps', 'Jenkins'],
  },
  {
    title: 'Observability',
    items: ['Prometheus', 'Grafana', 'Cloud Monitoring', 'Azure Monitor'],
  },
  {
    title: 'Programming & Systems',
    items: ['Python', 'Bash', 'Linux'],
  },
  {
    title: 'Data Platforms',
    items: ['PostgreSQL', 'MySQL', 'SQL Server', 'Azure Data Factory', 'BigQuery'],
  },
  {
    title: 'Cloud Security',
    items: ['IAM', 'RBAC', 'Managed Identities', 'NSGs', 'Azure Firewall', 'Private Endpoints'],
  },
]

const experience = [
  {
    company: 'SagarSoft (India) Ltd',
    role: 'Senior Software Engineer – Cloud & DevOps',
    period: 'July 2024 – Present',
    location: 'Hyderabad, India',
    points: [
      'Designed and managed Azure development and production infrastructure.',
      'Implemented cloud networking and security using Private Endpoints, NSGs, Azure Firewall, Azure Policy, RBAC, and Managed Identities.',
      'Developed Azure Data Factory parent-child pipelines supporting more than 100 client profiles.',
      'Built CI/CD workflows with GitHub Actions for testing, Docker builds, publishing, and multi-environment deployments.',
      'Deployed containerized applications using Azure Container Apps and AWS ECS/Fargate.',
      'Implemented Azure Functions for serverless and event-driven workflows.',
      'Supported production monitoring, incident troubleshooting, root cause analysis, and service recovery.',
      'Optimized cloud service costs and reduced recurring infrastructure expenditure by approximately 40–50%; automated delivery workflows reduced manual deployment effort by approximately 60%.',
    ],
  },
  {
    company: 'Tech Mahindra',
    role: 'DevOps Engineer – Infrastructure Management',
    period: 'December 2023 – May 2024',
    location: 'Hyderabad, India',
    points: [
      'Provisioned and maintained AWS and GCP infrastructure.',
      'Developed reusable Terraform modules.',
      'Managed Docker deployments, troubleshooting, scaling, and rollback.',
      'Supported cloud monitoring, maintenance, and infrastructure troubleshooting.',
      'Performed SQL Server backup, restore, and maintenance activities.',
    ],
  },
  {
    company: 'Tata Consultancy Services (TCS)',
    role: 'AWS Developer',
    period: 'January 2022 – December 2023',
    location: 'Hyderabad, India',
    points: [
      'Worked with EC2, S3, ALB, Aurora, Lambda, API Gateway, and SQS.',
      'Supported highly available AWS infrastructure using VPC, ALB, Route 53, and Multi-AZ architecture.',
      'Automated infrastructure provisioning using Terraform.',
      'Managed IAM, security groups, networking, DNS, and VPN connectivity.',
      'Supported deployments, monitoring, and production issue resolution.',
    ],
  },
]

const projects = [
  {
    number: '01',
    title: 'Multi-Cloud Monitoring Platform',
    problem: 'Infrastructure teams need unified operational visibility across different cloud providers.',
    architecture: 'Centralized monitoring data pipeline using BigQuery, Cloud Run, and Cloud Storage.',
    technologies: ['GCP', 'BigQuery', 'Cloud Run', 'Cloud Storage'],
    contribution: 'Integrated cloud monitoring sources and designed a consolidated infrastructure visibility workflow.',
    outcome: 'Improved operational visibility with centralized service and resource monitoring.',
  },
  {
    number: '02',
    title: 'Multi-Cloud Cost Intelligence',
    problem: 'Provider-specific billing formats make cross-cloud spend analysis difficult.',
    architecture: 'Normalized billing pipelines feeding BigQuery and Looker Studio dashboards.',
    technologies: ['BigQuery', 'Looker Studio', 'Cloud Billing'],
    contribution: 'Built data normalization and reporting for service-level spend, trends, anomalies, and budgets.',
    outcome: 'Created a practical cross-cloud view of cost drivers and budget status.',
  },
  {
    number: '03',
    title: 'CI/CD Automation Platform',
    problem: 'Repeated build, scan, publish, and deployment steps add manual effort and risk.',
    architecture: 'Azure DevOps and GitHub Actions workflows with cross-repository triggers and Docker image delivery.',
    technologies: ['GitHub Actions', 'Azure DevOps', 'Docker', 'Trivy'],
    contribution: 'Automated smoke tests, image builds, vulnerability scanning, publishing, and virtual-server deployments.',
    outcome: 'Standardized delivery and reduced manual deployment effort.',
  },
  {
    number: '04',
    title: 'Azure Data Factory Pipeline',
    problem: 'More than 100 client profiles require repeatable, observable, and maintainable data orchestration.',
    architecture: 'Parent-child pipeline orchestration with validation, parallel execution, retries, and notifications.',
    technologies: ['Azure Data Factory', 'Azure Monitor'],
    contribution: 'Designed orchestration logic and operational handling for pipeline validation and failures.',
    outcome: 'Enabled scalable execution across a large set of client profiles.',
  },
  {
    number: '05',
    title: 'Kubernetes GitOps Deployment',
    problem: 'Teams need a repeatable way to manage application configuration and deployment state.',
    architecture: 'GitOps workflow using Kubernetes Deployment/Service manifests, Helm, and Argo CD.',
    technologies: ['Kubernetes', 'Helm', 'Argo CD'],
    contribution: 'Built hands-on deployment manifests and demonstrated repository-driven synchronization.',
    outcome: 'Established a hands-on GitOps deployment pattern; this is a learning project, not production EKS experience.',
  },
]

const certifications = [
  'Google Cloud Certified Associate Cloud Engineer',
  'AWS Certified Developer – Associate',
  'AWS Certified Cloud Practitioner',
]

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="section-heading">
      <p>{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className={`nav-shell ${scrolled ? 'nav-scrolled' : ''}`}>
        <nav className="nav container" aria-label="Primary navigation">
          <a className="brand" href="#top" aria-label="Go to top" onClick={closeMenu}>
            <span>KV</span>
          </a>
          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            {navItems.map(([label, id]) => (
              <a key={id} href={`#${id}`} onClick={closeMenu}>{label}</a>
            ))}
            <a className="nav-contact" href="#contact" onClick={closeMenu}>Contact</a>
          </div>
        </nav>
      </header>

      <main className="antialiased">
        <section className="hero" id="top">
          <div className="hero-grid" aria-hidden="true" />
          <div className="container hero-inner">
            <div className="hero-copy">
              <div className="status-pill"><span /> Available for engineering opportunities</div>
              <p className="hero-role">Senior Software Engineer</p>
              <h1>Engineering Reliable Cloud Infrastructure.</h1>
              <h1 className="headline-accent">Automating the Path to Production.</h1>
              <p className="hero-summary">
                I build and operate cloud infrastructure, automate delivery pipelines, and improve
                platform reliability across Azure, AWS, and GCP.
              </p>
              <div className="hero-tags" aria-label="Professional summary">
                <span><Cloud size={15} /> Cloud | DevOps | Platform Engineering</span>
                <span>Nearly 5 Years</span>
                <span><MapPin size={15} /> Bengaluru, India</span>
              </div>
              <div className="hero-actions">
                <a className="button button-primary" href="#projects">View Projects <ArrowRight size={17} /></a>
                <a className="button button-secondary" href={`${import.meta.env.BASE_URL}Kandala-Sri-Vagdevi-Resume.html`} download>
                  <Download size={17} /> Download Resume
                </a>
                <a className="text-link" href="#contact">Contact Me</a>
              </div>
              <div className="social-links">
                <a href="tel:+919390786465" aria-label="Phone">
                  <Phone size={18} /> +91 9390786465
                </a>
                <a href="https://linkedin.com/in/kandala-sri-vagdevi-973836222" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <Linkedin size={18} /> LinkedIn
                </a>
                <a href="https://github.com/Sri0108" target="_blank" rel="noreferrer" aria-label="GitHub">
                  <Github size={18} /> GitHub
                </a>
              </div>
            </div>
            <div className="hero-visual" aria-label="Cloud infrastructure architecture visualization">
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="architecture-card">
                <div className="window-bar"><span /><span /><span /></div>
                <div className="architecture-content">
                  <div className="node node-primary"><Cloud size={22} /><span>Cloud</span></div>
                  <div className="node-connector" />
                  <div className="node-row">
                    <div className="node"><Boxes size={20} /><span>Containers</span></div>
                    <div className="node"><Terminal size={20} /><span>CI/CD</span></div>
                    <div className="node"><ShieldCheck size={20} /><span>Security</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="about">
          <div className="container about-layout">
            <SectionHeading eyebrow="01 / ABOUT" title="Cloud engineering with an operational mindset." />
            <div className="about-copy">
              <p className="lead">
                I am a Cloud and DevOps engineer with nearly five years of experience building,
                automating, deploying, and supporting cloud infrastructure and application platforms.
              </p>
              <p>
                My work spans Microsoft Azure, AWS, and GCP, with a focus on infrastructure as code,
                CI/CD engineering, containerized deployments, cloud networking and security,
                monitoring, production troubleshooting, and infrastructure cost optimization.
              </p>
              <p>
                I enjoy turning operational complexity into reliable, repeatable systems that teams
                can deploy and maintain with confidence.
              </p>
              <div className="capability-row">
                <span>Infrastructure as Code</span>
                <span>CI/CD</span>
                <span>Cloud Networking</span>
                <span>Reliability</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt" id="expertise">
          <div className="container">
            <SectionHeading eyebrow="02 / EXPERTISE" title="A practical multi-cloud engineering stack." />
            <div className="expertise-grid">
              {expertise.map((group, index) => (
                <article className="expertise-card" key={group.title}>
                  <div className="card-index">0{index + 1}</div>
                  <h3>{group.title}</h3>
                  <div className="tag-list">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="experience">
          <div className="container">
            <SectionHeading eyebrow="03 / EXPERIENCE" title="Building and operating production platforms." />
            <div className="timeline">
              {experience.map((job) => (
                <article className="timeline-item" key={job.company}>
                  <div className="timeline-marker" />
                  <div className="timeline-meta">
                    <p>{job.period}</p>
                    <span>{job.location}</span>
                  </div>
                  <div className="timeline-card">
                    <h3>{job.role}</h3>
                    <p className="company">{job.company}</p>
                    <ul>
                      {job.points.map((point) => <li key={point}>{point}</li>)}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-alt" id="projects">
          <div className="container">
            <SectionHeading eyebrow="04 / SELECTED WORK" title="Engineering systems with clear architecture." />
            <div className="project-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <div className="project-top">
                    <span>{project.number}</span>
                    <div className="project-line" />
                  </div>
                  <h3>{project.title}</h3>
                  <dl>
                    <div><dt>Problem</dt><dd>{project.problem}</dd></div>
                    <div><dt>Architecture</dt><dd>{project.architecture}</dd></div>
                    <div><dt>Contribution</dt><dd>{project.contribution}</dd></div>
                    <div><dt>Outcome</dt><dd>{project.outcome}</dd></div>
                  </dl>
                  <div className="tag-list project-tags">
                    {project.technologies.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section" id="credentials">
          <div className="container credentials-grid">
            <div>
              <SectionHeading eyebrow="05 / CERTIFICATIONS" title="Cloud credentials." />
              <div className="cert-list">
                {certifications.map((cert) => (
                  <article className="cert-card" key={cert}>
                    <Award size={22} />
                    <p>{cert}</p>
                  </article>
                ))}
              </div>
            </div>
            <div id="education">
              <SectionHeading eyebrow="06 / EDUCATION" title="Academic foundation." />
              <div className="education-list">
                <article>
                  <p className="period">2024–2026</p>
                  <h3>Master of Computer Applications – Artificial Intelligence</h3>
                  <p>Indira Gandhi National Open University (IGNOU)</p>
                  <span>CGPA: 7.96</span>
                </article>
                <article>
                  <p className="period">2018–2021</p>
                  <h3>Bachelor of Science – Computers</h3>
                  <p>Sriharsha Degree College for Women, Acharya Nagarjuna University</p>
                  <span>CGPA: 8.94</span>
                </article>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-inner">
            <div>
              <p className="contact-eyebrow">07 / CONTACT</p>
              <h2>Let&apos;s Build Something Reliable.</h2>
              <p>
                Interested in cloud infrastructure, DevOps automation, platform engineering, or
                solving complex reliability challenges? Let&apos;s connect.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-primary" href="mailto:srivagdevikandala01@gmail.com">
                <Mail size={17} /> Email Me
              </a>
              <a className="button button-secondary" href="tel:+919390786465">
                <Phone size={17} /> Call Me
              </a>
              <a className="button button-secondary" href="https://linkedin.com/in/kandala-sri-vagdevi-973836222" target="_blank" rel="noreferrer">
                <Linkedin size={17} /> LinkedIn
              </a>
              <a className="button button-secondary" href="https://github.com/Sri0108" target="_blank" rel="noreferrer">
                <Github size={17} /> GitHub
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <p>© {new Date().getFullYear()} Kandala Sri Vagdevi</p>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </>
  )
}

export default App
