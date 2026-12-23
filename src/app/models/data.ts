export const links = {
  email: 'ananyaspoojary21@gmail.com', phone: '+91 7676462320',
  github: 'https://github.com/ananyaspoojary21-blip',
  linkedin: 'https://www.linkedin.com/in/ananya-b231b42a0/',
  resume: 'resume/Ananya-S-Poojary-Resume.pdf',
};
export const nav = ['home', 'about', 'skills', 'projects', 'experience', 'certifications', 'education', 'contact'];
export const roles = ['Cloud Computing Enthusiast', 'DevOps Engineer', 'Cloud Infrastructure Enthusiast', 'Aspiring SRE'];
const s = (name: string, icon = '') => ({ name, icon });
export const skills = [
  { title: 'Cloud platforms', items: [s('AWS', 'aws'), s('Microsoft Azure', 'azure'), s('Amazon EC2'), s('Amazon VPC'), s('AWS IAM'), s('Amazon ECR')] },
  { title: 'DevOps and CI/CD', items: [s('Jenkins', 'jenkins'), s('GitHub Actions', 'gha'), s('Argo CD', 'argo'), s('GitOps'), s('Helm', 'helm')] },
  { title: 'Containers and orchestration', items: [s('Docker', 'docker'), s('Kubernetes', 'k8s')] },
  { title: 'Monitoring and observability', items: [s('Prometheus', 'prom'), s('Grafana', 'grafana')] },
  { title: 'Programming and databases', items: [s('Python', 'python'), s('SQL', 'sql')] },
  { title: 'Operating systems', items: [s('Linux', 'linux')] },
];
export const experience = [
  { title: 'AI for Sustainability Virtual Internship', org: '1M1B, IBM SkillsBuild & AICTE', date: 'January 2026', text: 'Completed a virtual internship on Artificial Intelligence, Responsible AI and Sustainability, aligned with the United Nations Sustainable Development Goals.' },
  { title: 'Cloud Computing Intern', org: 'Innovilla & Teachnook', date: 'December 2024', text: 'Developed foundational expertise in cloud computing, AWS, networking, security and scalable infrastructure management.' },
];
export const projects = [
  {
    category: 'Campus Management',
    title: 'NEXORA – Smart Campus Management System',
    repo: 'https://github.com/ananyaspoojary21-blip/NEXORA',
    liveUrl: 'https://nexora-pgz6.netlify.app/',
    image: 'images/nexora-project.png',
    imageAlt: 'Screenshot of the NEXORA Smart Campus Management homepage, showing its campus platform interface.',
    tech: ['React', 'React Router', 'JavaScript', 'CSS', 'Browser localStorage'],
    text: 'A campus-management prototype that brings student, faculty and administrative information together through one interface, with pages describing admissions, attendance, examinations and fee workflows.',
    details: 'The React SPA provides informational student, faculty, academic and fee pages, plus registration, login and an administrator dashboard. Registration and contact submissions are stored in browser localStorage for review in the dashboard. Several admin areas (departments, attendance, examinations and reports) are marked Coming Soon. Login states that no authentication service is connected, and the platform has no live institutional backend.',
  },
  {
    category: 'Cloud Cost Optimization',
    title: 'AWS EBS Snapshot Cost Optimization',
    repo: 'https://github.com/ananyaspoojary21-blip/aws-ebs-cost-optimization',
    image: 'images/aws-ebs-architecture.svg',
    imageAlt: 'AWS architecture diagram showing scheduled Lambda snapshot checks, safety validation, dry-run behavior and notifications.',
    tech: ['AWS Lambda', 'Amazon EC2', 'Amazon EBS', 'Amazon EventBridge', 'Amazon SNS', 'AWS IAM', 'Amazon CloudWatch', 'Python', 'Boto3'],
    text: 'Developed a serverless AWS cost-optimization solution that identifies potentially stale EBS snapshots using AWS Lambda and Boto3. Implemented automated snapshot lifecycle management with configurable age thresholds, explicit opt-in tagging, volume attachment validation and dry-run execution to prevent unintended deletion. Integrated Amazon EventBridge for scheduled execution and Amazon SNS for notifications.',
    details: 'Snapshots require the AutoDelete=true opt-in tag and must be at least MIN_AGE_DAYS = 30 old. The Lambda checks whether the source volume is attached to a running instance and defaults to DRY_RUN = True. EventBridge schedules execution; CloudWatch logs and SNS notifications report results. No financial savings are claimed.',
  },
  {
    category: 'Kubernetes & Autoscaling',
    title: 'Kubernetes LLM-Assisted Autoscaling Lab',
    repo: 'https://github.com/ananyaspoojary21-blip/kubernetes-llm-autoscaling',
    image: 'images/kubernetes-autoscaling-architecture.svg',
    imageAlt: 'Kubernetes autoscaling lab diagram showing a Flask workload, HPA-controlled replicas, Prometheus metrics and a disconnected advisory-only LLM concept.',
    tech: ['Kubernetes', 'Docker', 'Python', 'Flask', 'React', 'TypeScript', 'Prometheus metrics', 'Horizontal Pod Autoscaler', 'LLM Advisory UI', 'Grafana'],
    text: 'Built an autoscaling research console with a Flask workload service for bounded CPU generation, Kubernetes Deployment/HPA manifests and a Prometheus metrics endpoint. The dashboard records workload runs; its LLM-advisor concept is non-mutating, while live LLM inference and Grafana integration are not implemented.',
    details: 'The HPA manifest scales from 1–5 replicas against CPU utilization; the Flask API exposes bounded /cpu and /work endpoints, Prometheus metrics and a ServiceMonitor manifest. The dashboard stores run history in browser localStorage. Its interface presents LLM reasoning as advisory only; no live LLM integration or Grafana deployment is included, and Kubernetes HPA remains the only scaling controller.',
  },
  {
    category: 'Microservices',
    title: 'Production Incident Lab – Microservices Architecture',
    repo: 'https://github.com/ananyaspoojary21-blip/Production-incident-lab',
    image: 'images/production-incident-lab-architecture.svg',
    imageAlt: 'Docker Compose architecture diagram showing a React frontend, API Gateway, Product, Order and Payment services, and PostgreSQL.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Docker', 'Docker Compose', 'PostgreSQL', 'SQLAlchemy', 'Microservices Architecture', 'REST APIs'],
    text: 'Designed a production-inspired microservices environment to explore service communication, application health monitoring and distributed request workflows. Implemented an API Gateway with independent Product, Order and Payment services, integrated with PostgreSQL for order persistence. Built a web console to manage product browsing, order creation, transaction tracing and service health inspection.',
    details: 'Docker Compose runs the API Gateway, Product, Order and simulated Payment services with PostgreSQL persistence for orders and health checks for the services. The README describes a healthy-baseline application; Kubernetes, CI/CD, observability tooling, failure injection and incident simulations are not implemented.',
  },
];
export const certifications = [
  { name: 'Azure Fundamentals (AZ-900)', by: 'Microsoft Certified' },
  { name: 'Cloud Infrastructure 2025 Certified AI Foundations Associate', by: 'Oracle' },
  { name: 'Theory of Computation', by: 'NPTEL' },
];
export const education = [
  { year: '2027', name: 'B.Tech in Computer Science (Cloud Computing Specialization)', place: 'Alliance University, Bengaluru', score: 'CGPA: 8.79' },
  { year: '2022', name: 'Class XII (PUC)', place: 'Vani Pre University College, Belthangady', score: 'Board: KSEAB · Percentage: 93.5%' },
  { year: '2020', name: 'Class X', place: 'Anugraha English Medium School, Ujire', score: 'Board: KSEAB · Percentage: 93.6%' },
];
