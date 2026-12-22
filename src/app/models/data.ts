export const links = {
  email: 'ananyaspoojary21@gmail.com', phone: '+91 7676462320',
  github: 'https://github.com/ananyaspoojary21-blip',
  linkedin: 'https://www.linkedin.com/in/ananya-b231b42a0/',
  resume: 'resume/Ananya-S-Poojary-Resume.pdf',
};
export const nav = ['home', 'about', 'skills', 'experience', 'projects', 'certifications', 'contact'];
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
// Paste repository URLs into `repo`. Add a screenshot path to `image` to replace the flow diagram.
export const projects = [
  { title: 'Complete DevOps CI/CD Implementation using Docker, Kubernetes & GitOps', repo: '', image: '', flow: ['Commit', 'GitHub Actions', 'Docker', 'Argo CD', 'Kubernetes'], tech: ['Golang', 'Docker', 'Kubernetes', 'GitHub Actions', 'Helm', 'Argo CD'], text: 'Developed an end-to-end CI/CD and GitOps platform for a Golang application, enabling automated and scalable cloud-native deployments.' },
  { title: 'AWS Cloud Cost Optimization: Identifying Stale Resources', repo: '', image: '', flow: ['EC2 / EBS', 'Lambda', 'Snapshot lifecycle'], tech: ['AWS Lambda', 'EC2', 'EBS', 'Python'], text: 'Automated EBS snapshot lifecycle management using AWS Lambda, enhancing cloud cost optimization, resource governance and operational efficiency.' },
];
export const certifications = [
  { name: 'Azure Fundamentals (AZ-900)', by: 'Microsoft Certified' },
  { name: 'Cloud Infrastructure 2025 Certified AI Foundations Associate', by: 'Oracle' },
  { name: 'Theory of Computation', by: 'NPTEL' },
];
export const education = [
  { year: '2027', name: 'B.Tech Computer Science (Cloud Computing)', place: 'Alliance University, Bengaluru', score: 'CGPA 8.79' },
  { year: '2022', name: 'Class XII', place: 'KSEAB', score: '93.5%' },
  { year: '2020', name: 'Class X', place: 'KSEAB', score: '93.6%' },
];
