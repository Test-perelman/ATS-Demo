export const mockStats = {
  totalCandidates: 247,
  openJobs: 18,
  interviewsThisWeek: 14,
  revenue: 284500,
  placementRate: 68,
  activeSubmissions: 43,
  pendingInvoices: 7,
  vendorsActive: 12,
};

export const mockActivityFeed = [
  { id: 1, type: 'hire', text: 'Sarah Chen moved to Hired', time: '2m ago', color: '#00ADB5' },
  { id: 2, type: 'interview', text: 'Interview scheduled: Marcus Webb @ Apex Corp', time: '18m ago', color: '#7C3AED' },
  { id: 3, type: 'submission', text: 'New submission: Dev Lead role at NovaTech', time: '34m ago', color: '#F59E0B' },
  { id: 4, type: 'invoice', text: 'Invoice #INV-2847 paid — $18,400', time: '1h ago', color: '#10B981' },
  { id: 5, type: 'candidate', text: 'Jordan Patel added to talent bench', time: '2h ago', color: '#00ADB5' },
  { id: 6, type: 'job', text: 'New job posted: Senior ML Engineer @ Helios AI', time: '3h ago', color: '#F59E0B' },
  { id: 7, type: 'hire', text: 'Priya Sharma offer accepted', time: '5h ago', color: '#10B981' },
  { id: 8, type: 'interview', text: 'Interview completed: Alex Rodriguez', time: '6h ago', color: '#7C3AED' },
];

export const mockCandidates = [
  // Applied
  { id: 'c1', name: 'Olivia Torres', title: 'Senior React Developer', skills: ['React', 'TypeScript', 'Node.js'], stage: 'Applied', location: 'Austin, TX', experience: '7 years', avatar: 'OT', rating: 4.2, email: 'olivia.torres@email.com', phone: '+1 512-334-9021', summary: 'Full-stack engineer with deep React expertise and a track record of shipping at scale. Led frontend architecture at two Series B startups.' },
  { id: 'c2', name: 'Ethan Nguyen', title: 'Data Engineer', skills: ['Python', 'Spark', 'dbt', 'Snowflake'], stage: 'Applied', location: 'Seattle, WA', experience: '5 years', avatar: 'EN', rating: 3.9, email: 'ethan.nguyen@email.com', phone: '+1 206-771-4455', summary: 'Data engineer specialized in modern data stack. Built ETL pipelines processing 500M+ records daily at CloudMetrics.' },
  { id: 'c3', name: 'Amara Diallo', title: 'DevOps Engineer', skills: ['Kubernetes', 'Terraform', 'AWS', 'CI/CD'], stage: 'Applied', location: 'Remote', experience: '6 years', avatar: 'AD', rating: 4.5, email: 'amara.diallo@email.com', phone: '+1 415-882-3310', summary: 'Infrastructure specialist with strong cloud-native experience. Reduced deployment time by 70% at Nexus Corp.' },
  // Screening
  { id: 'c4', name: 'Marcus Webb', title: 'Product Manager', skills: ['Roadmapping', 'SQL', 'Agile', 'Figma'], stage: 'Screening', location: 'New York, NY', experience: '9 years', avatar: 'MW', rating: 4.7, email: 'marcus.webb@email.com', phone: '+1 917-234-5678', summary: 'Strategic PM with consumer and enterprise experience. Managed $40M product portfolio at Stripe.' },
  { id: 'c5', name: 'Priya Sharma', title: 'ML Engineer', skills: ['PyTorch', 'MLflow', 'Python', 'CUDA'], stage: 'Screening', location: 'San Francisco, CA', experience: '4 years', avatar: 'PS', rating: 4.8, email: 'priya.sharma@email.com', phone: '+1 415-991-2237', summary: 'Machine learning engineer focused on LLM fine-tuning and production model deployment. MS from Stanford.' },
  { id: 'c6', name: 'Jordan Patel', title: 'Backend Engineer', skills: ['Go', 'gRPC', 'PostgreSQL', 'Redis'], stage: 'Screening', location: 'Denver, CO', experience: '5 years', avatar: 'JP', rating: 4.1, email: 'jordan.patel@email.com', phone: '+1 720-556-1122', summary: 'Go specialist building high-throughput microservices. Designed payment processing system handling 50k TPS.' },
  // Interview
  { id: 'c7', name: 'Sarah Chen', title: 'Engineering Manager', skills: ['Leadership', 'System Design', 'React', 'Go'], stage: 'Interview', location: 'San Jose, CA', experience: '12 years', avatar: 'SC', rating: 4.9, email: 'sarah.chen@email.com', phone: '+1 408-773-9944', summary: 'Engineering leader who has scaled teams from 5 to 40 engineers. Previously at Google, Airbnb. Strong technical depth.' },
  { id: 'c8', name: 'Liam O\'Brien', title: 'Fullstack Engineer', skills: ['Next.js', 'Python', 'AWS', 'PostgreSQL'], stage: 'Interview', location: 'Boston, MA', experience: '6 years', avatar: 'LO', rating: 4.3, email: 'liam.obrien@email.com', phone: '+1 617-443-8801', summary: 'Versatile full-stack engineer, strong in Next.js and FastAPI. Built SaaS platforms with 100k+ users.' },
  { id: 'c9', name: 'Zara Ahmed', title: 'UX Engineer', skills: ['React', 'Figma', 'CSS', 'Accessibility'], stage: 'Interview', location: 'Chicago, IL', experience: '5 years', avatar: 'ZA', rating: 4.6, email: 'zara.ahmed@email.com', phone: '+1 312-990-2255', summary: 'Bridges design and engineering. Expert in accessible UI systems and design-to-code workflows.' },
  // Offer
  { id: 'c10', name: 'Daniel Kim', title: 'Staff Engineer', skills: ['Java', 'Kotlin', 'Microservices', 'Kafka'], stage: 'Offer', location: 'Atlanta, GA', experience: '11 years', avatar: 'DK', rating: 4.7, email: 'daniel.kim@email.com', phone: '+1 404-662-7733', summary: 'Staff-level backend engineer with distributed systems expertise. Led infra modernization reducing AWS costs 40%.' },
  { id: 'c11', name: 'Nadia Volkov', title: 'Security Engineer', skills: ['Penetration Testing', 'AWS', 'Python', 'SIEM'], stage: 'Offer', location: 'Remote', experience: '8 years', avatar: 'NV', rating: 4.5, email: 'nadia.volkov@email.com', phone: '+1 650-311-4490', summary: 'AppSec and cloud security specialist. OSCP certified. Built SOC tooling at CrowdStrike.' },
  // Hired
  { id: 'c12', name: 'Alex Rodriguez', title: 'iOS Engineer', skills: ['Swift', 'SwiftUI', 'Combine', 'CoreData'], stage: 'Hired', location: 'Miami, FL', experience: '7 years', avatar: 'AR', rating: 4.6, email: 'alex.rodriguez@email.com', phone: '+1 305-778-4401', summary: 'iOS specialist with App Store experience across consumer and fintech. Led mobile team at PayFlow.' },
  { id: 'c13', name: 'Mei Lin', title: 'Data Scientist', skills: ['R', 'Python', 'Statistics', 'Tableau'], stage: 'Hired', location: 'Portland, OR', experience: '6 years', avatar: 'ML', rating: 4.4, email: 'mei.lin@email.com', phone: '+1 503-228-9977', summary: 'Quantitative analyst turned data scientist. PhD in Statistics. Expertise in causal inference and experimentation.' },
  { id: 'c14', name: 'Carlos Mendez', title: 'Cloud Architect', skills: ['Azure', 'Terraform', 'Docker', 'Networking'], stage: 'Hired', location: 'Dallas, TX', experience: '13 years', avatar: 'CM', rating: 4.8, email: 'carlos.mendez@email.com', phone: '+1 214-556-3344', summary: 'Azure-certified architect designing enterprise-grade cloud infrastructure. Migrated 200+ workloads to cloud.' },
  { id: 'c15', name: 'Fen Zhang', title: 'QA Lead', skills: ['Selenium', 'Cypress', 'Python', 'Test Strategy'], stage: 'Hired', location: 'Houston, TX', experience: '8 years', avatar: 'FZ', rating: 4.2, email: 'fen.zhang@email.com', phone: '+1 713-445-6612', summary: 'QA leader building automation frameworks from scratch. Reduced regression time from 8h to 45min at Kognitive.' },
];

export const mockJobs = [
  { id: 'j1', title: 'Senior ML Engineer', client: 'Helios AI', location: 'San Francisco, CA', status: 'Open', candidates: 12, posted: 'Mar 18, 2025', rate: '$85/hr', description: 'Build and deploy production ML models for our recommendation engine. Work closely with data platform team.', requirements: ['Python', 'PyTorch', 'MLflow', '5+ years ML experience', 'LLM experience a plus'] },
  { id: 'j2', title: 'Engineering Manager', client: 'Apex Corp', location: 'New York, NY', status: 'Open', candidates: 7, posted: 'Mar 15, 2025', rate: '$120/hr', description: 'Lead a team of 8 engineers building Apex\'s core B2B platform. Partner with product and design.', requirements: ['5+ years engineering management', 'Strong backend background', 'Agile/Scrum', 'System design'] },
  { id: 'j3', title: 'DevOps Lead', client: 'NovaTech', location: 'Remote', status: 'Open', candidates: 9, posted: 'Mar 12, 2025', rate: '$95/hr', description: 'Own CI/CD infrastructure and platform reliability. Build tooling that makes 60 engineers more productive.', requirements: ['Kubernetes', 'Terraform', 'AWS', 'CI/CD pipelines', 'Incident management'] },
  { id: 'j4', title: 'Staff Backend Engineer', client: 'Quantum Finance', location: 'Chicago, IL', status: 'Open', candidates: 5, posted: 'Mar 10, 2025', rate: '$130/hr', description: 'Design scalable APIs for our trading platform. This is a senior IC role with significant architecture ownership.', requirements: ['Java or Go', 'Distributed systems', 'High-throughput systems', '10+ years experience'] },
  { id: 'j5', title: 'Product Designer', client: 'Orbit SaaS', location: 'Austin, TX', status: 'Open', candidates: 15, posted: 'Mar 8, 2025', rate: '$75/hr', description: 'Shape the visual direction of Orbit\'s flagship product. From wireframes to polished Figma specs.', requirements: ['Figma', 'Design systems', 'User research', 'B2B SaaS experience'] },
  { id: 'j6', title: 'iOS Engineer', client: 'PayFlow', location: 'Miami, FL', status: 'Closed', candidates: 18, posted: 'Feb 20, 2025', rate: '$90/hr', description: 'Build Swift/SwiftUI features for our mobile payments app. 2M+ active users.', requirements: ['Swift', 'SwiftUI', 'Combine', 'Payments or fintech experience'] },
  { id: 'j7', title: 'Data Platform Engineer', client: 'CloudMetrics', location: 'Seattle, WA', status: 'Open', candidates: 6, posted: 'Mar 22, 2025', rate: '$100/hr', description: 'Build the data infrastructure that powers analytics across 300+ enterprise clients.', requirements: ['Python', 'Spark', 'dbt', 'Snowflake or BigQuery', 'Data modeling'] },
  { id: 'j8', title: 'Security Architect', client: 'Sentinel Systems', location: 'Remote', status: 'Draft', candidates: 0, posted: 'Mar 25, 2025', rate: '$140/hr', description: 'Define and implement our security architecture as we scale to SOC 2 Type II compliance.', requirements: ['Cloud security', 'SIEM', 'Compliance frameworks', 'CISSP or CISM preferred'] },
];

export const mockInterviews = [
  { id: 'i1', candidate: 'Marcus Webb', job: 'Engineering Manager', company: 'Apex Corp', interviewer: 'Rachel Kim', date: 'Apr 2, 2025', time: '10:00 AM', type: 'Video', status: 'Scheduled', link: 'zoom.us/j/12345' },
  { id: 'i2', candidate: 'Priya Sharma', job: 'Senior ML Engineer', company: 'Helios AI', interviewer: 'David Park', date: 'Apr 2, 2025', time: '2:00 PM', type: 'Video', status: 'Scheduled', link: 'meet.google.com/abc' },
  { id: 'i3', candidate: 'Zara Ahmed', job: 'Product Designer', company: 'Orbit SaaS', interviewer: 'Tom Ellis', date: 'Apr 3, 2025', time: '11:30 AM', type: 'Onsite', status: 'Scheduled', link: null },
  { id: 'i4', candidate: 'Jordan Patel', job: 'Staff Backend Engineer', company: 'Quantum Finance', interviewer: 'Lisa Nguyen', date: 'Apr 3, 2025', time: '3:00 PM', type: 'Phone', status: 'Scheduled', link: null },
  { id: 'i5', candidate: 'Liam O\'Brien', job: 'DevOps Lead', company: 'NovaTech', interviewer: 'James Carter', date: 'Apr 4, 2025', time: '1:00 PM', type: 'Video', status: 'Scheduled', link: 'zoom.us/j/67890' },
  { id: 'i6', candidate: 'Sarah Chen', job: 'Engineering Manager', company: 'Apex Corp', interviewer: 'Rachel Kim', date: 'Mar 28, 2025', time: '10:00 AM', type: 'Video', status: 'Completed', link: null },
  { id: 'i7', candidate: 'Alex Rodriguez', job: 'iOS Engineer', company: 'PayFlow', interviewer: 'Michael Tan', date: 'Mar 25, 2025', time: '11:00 AM', type: 'Onsite', status: 'Completed', link: null },
  { id: 'i8', candidate: 'Daniel Kim', job: 'Staff Backend Engineer', company: 'Quantum Finance', interviewer: 'Lisa Nguyen', date: 'Mar 24, 2025', time: '2:30 PM', type: 'Video', status: 'Completed', link: null },
  { id: 'i9', candidate: 'Nadia Volkov', job: 'Security Architect', company: 'Sentinel Systems', interviewer: 'Chris Moore', date: 'Mar 20, 2025', time: '10:00 AM', type: 'Video', status: 'Completed', link: null },
  { id: 'i10', candidate: 'Olivia Torres', job: 'Senior ML Engineer', company: 'Helios AI', interviewer: 'David Park', date: 'Mar 19, 2025', time: '3:00 PM', type: 'Phone', status: 'Completed', link: null },
];

export const mockInvoices = [
  { id: 'inv1', number: 'INV-2847', client: 'PayFlow', amount: 18400, status: 'Paid', issued: 'Mar 1, 2025', due: 'Mar 31, 2025', items: [{ desc: 'iOS Engineer placement - Alex Rodriguez', qty: 160, rate: 115, total: 18400 }] },
  { id: 'inv2', number: 'INV-2848', client: 'Apex Corp', amount: 32000, status: 'Paid', issued: 'Mar 5, 2025', due: 'Apr 4, 2025', items: [{ desc: 'Engineering Manager search - March', qty: 1, rate: 32000, total: 32000 }] },
  { id: 'inv3', number: 'INV-2849', client: 'Helios AI', amount: 27200, status: 'Pending', issued: 'Mar 15, 2025', due: 'Apr 14, 2025', items: [{ desc: 'Senior ML Engineer - 2 candidates screened', qty: 320, rate: 85, total: 27200 }] },
  { id: 'inv4', number: 'INV-2850', client: 'NovaTech', amount: 15200, status: 'Pending', issued: 'Mar 18, 2025', due: 'Apr 17, 2025', items: [{ desc: 'DevOps Lead screening & shortlist', qty: 160, rate: 95, total: 15200 }] },
  { id: 'inv5', number: 'INV-2841', client: 'CloudMetrics', amount: 9800, status: 'Overdue', issued: 'Feb 15, 2025', due: 'Mar 17, 2025', items: [{ desc: 'Data Engineer placement - Ethan Nguyen', qty: 98, rate: 100, total: 9800 }] },
  { id: 'inv6', number: 'INV-2839', client: 'Quantum Finance', amount: 22100, status: 'Overdue', issued: 'Feb 10, 2025', due: 'Mar 12, 2025', items: [{ desc: 'Staff Backend Engineer search', qty: 170, rate: 130, total: 22100 }] },
  { id: 'inv7', number: 'INV-2851', client: 'Orbit SaaS', amount: 11250, status: 'Pending', issued: 'Mar 22, 2025', due: 'Apr 21, 2025', items: [{ desc: 'Product Designer sourcing - March', qty: 150, rate: 75, total: 11250 }] },
];

export const mockVendors = [
  { id: 'v1', name: 'TalentBridge LLC', type: 'Staffing Agency', contact: 'Karen Osei', email: 'karen@talentbridge.io', placements: 24, revenue: 184000, status: 'Active', since: 'Jan 2023' },
  { id: 'v2', name: 'Nexus Recruit', type: 'Executive Search', contact: 'Brian Holloway', email: 'brian@nexusrecruit.com', placements: 11, revenue: 97500, status: 'Active', since: 'Jun 2023' },
  { id: 'v3', name: 'PeakHire Partners', type: 'RPO', contact: 'Sandra Ito', email: 'sandra@peakhire.co', placements: 38, revenue: 312000, status: 'Active', since: 'Mar 2022' },
  { id: 'v4', name: 'CodeSource Inc.', type: 'Tech Staffing', contact: 'Ryan Marsh', email: 'ryan@codesource.io', placements: 19, revenue: 156700, status: 'Active', since: 'Aug 2023' },
  { id: 'v5', name: 'Horizon Talent Co.', type: 'Contract Staffing', contact: 'Alicia Fernandez', email: 'alicia@horizontalent.com', placements: 7, revenue: 52300, status: 'Inactive', since: 'Nov 2022' },
  { id: 'v6', name: 'SprintHire', type: 'Tech Staffing', contact: 'Derek Wu', email: 'derek@sprinthire.com', placements: 14, revenue: 118900, status: 'Active', since: 'Feb 2024' },
];

export const pipelineStages = ['Applied', 'Screening', 'Interview', 'Offer', 'Hired'];
