/*
  Add each project here. Use the links array for any public resources:
  live, github, linkedin, devpost, video, demo, or paper.
*/
const projects = [
  {
    title: 'MetaCluster',
    type: 'NeurIPS 2026 paper',
    description: 'Research on clustering-based parameter sharing for Kolmogorov-Arnold Networks. Accepted to NeurIPS 2026; reported up to 80x parameter-storage reduction on evaluated image-classification models without accuracy loss.',
    tags: ['PyTorch', 'KANs', 'Compression'],
    links: [
      { type: 'paper', url: 'https://arxiv.org/abs/2510.19105', label: 'Read paper' },
      { type: 'conference', url: 'https://neurips.cc/virtual/2026/loc/atlanta/poster/148967', label: 'NeurIPS 2026 poster page' }
    ]
  },
  {
    title: 'Brawlmegle',
    type: 'DubHacks 2026 - 2nd Place',
    description: 'A webcam-based online fighting game that turns players into 3D fighters and recognizes body movements for combat. Built with OpenAI models, TRELLIS.2 on an EC2 GPU server, MediaPipe, a trained TCN, and a custom fight engine.',
    tags: ['OpenAI', 'MediaPipe', 'TCN', 'EC2'],
    links: [
      { type: 'live', url: 'https://brawlmegle.com', label: 'Live site' },
      { type: 'linkedin', url: 'https://lnkd.in/p/edHAeSGv', label: 'LinkedIn post' },
      { type: 'devpost', url: 'https://lnkd.in/gKH-qiCq', label: 'Devpost project' },
      { type: 'video', url: 'https://lnkd.in/g4bgZnJb', label: 'Trailer video' }
    ]
  },
  {
    title: 'Cortex',
    type: 'BeaverHacks 2026 - 2nd Place',
    description: 'A closed-loop AI system built at BeaverHacks that connects GitHub, logs, analytics, Discord, and documentation to monitor and respond to operational issues. 2nd Place, C1 Best Agent Infrastructure Track.',
    tags: ['AI agents', 'Node.js', 'Realtime'],
    links: [
      { type: 'linkedin', url: 'https://lnkd.in/p/eaehCjuu', label: 'LinkedIn post' },
      { type: 'submission', url: 'https://judge.beaverhacks.org/cmlfqho300000kv04wi9199a5/projects/cmoq62z1401tbl504jt5pmcnn', label: 'BeaverHacks submission' },
      { type: 'video', url: 'https://www.youtube.com/watch?v=W-G9XiQOn6A', label: 'YouTube demo' }
    ]
  },
  {
    title: 'Njobvu-AI',
    type: 'Research software',
    description: 'Open-source collaborative image-labeling and computer-vision research software. I contribute as an Undergrad Computation Researcher through debugging, implementation, Docker configuration, and code-quality improvements.',
    tags: ['Node.js', 'Express', 'Docker'],
    links: [
      { type: 'github', url: 'https://github.com/sullichrosu/Njobvu-AI', label: 'GitHub repository' }
    ]
  },
  { title: 'LiftLog', type: 'Web application', description: 'Fitness tracking application built in an Agile/Scrum team with workout logging and data management.', tags: ['React', 'TypeScript', 'MongoDB'] },
  { title: 'Vision Cursor', type: 'Computer vision', description: 'Hands-free cursor control that processes camera input and maps hand gestures to cursor movement, clicks, and dragging.', tags: ['Python', 'OpenCV', 'MediaPipe'] },
  { title: 'CareSync', type: 'Full-stack application', description: 'Healthcare management application with JWT authentication, prescriptions and appointments, medication inventory, and refill alerts.', tags: ['React', 'Node.js', 'SQLite'] },
  { title: 'AI Quiz Application', type: 'Hackathon project', description: 'Web quiz application built during a 24-hour hackathon. Integrated Gemini API and Groq SDK to generate and validate questions and answers.', tags: ['Node.js', 'Express', 'Gemini API'] },
  { title: 'DocuVault', type: 'Secure web application', description: 'Document-management system with authenticated access, bcrypt password hashing, CSRF protection, and role-based access control.', tags: ['Python', 'Flask', 'SQLite'] },
  { title: 'FinTrack', type: 'Web application', description: 'Personal finance application with expense categories, tracking, and spending-trend visualizations.', tags: ['Python', 'Flask', 'JavaScript'] },
  { title: 'Digital Portfolio Website', type: 'Web development', description: 'Responsive portfolio website built to present projects, technical skills, and academic work.', tags: ['HTML', 'CSS', 'JavaScript'] }
];

function resourceIcon(type) {
  const icons = {
    live: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8"></circle><path d="M4 12h16M12 4c2.2 2.2 3.3 4.9 3.3 8S14.2 17.8 12 20M12 4C9.8 6.2 8.7 8.9 8.7 12s1.1 5.8 3.3 8"></path></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 19.4c-4 .9-4.9-1.7-4.9-1.7-.7-1.7-1.7-2.2-1.7-2.2-1.4-1 .1-1 .1-1 1.5.1 2.3 1.6 2.3 1.6 1.4 2.3 3.6 1.7 4.5 1.3.1-1 .5-1.7 1-2.1-3.2-.4-6.6-1.6-6.6-7.1 0-1.6.6-2.9 1.5-3.9-.2-.4-.7-1.8.1-3.8 0 0 1.2-.4 4 1.5a13.8 13.8 0 0 1 7.2 0c2.7-1.9 4-1.5 4-1.5.8 2 .3 3.4.1 3.8 1 1 1.5 2.3 1.5 3.9 0 5.5-3.4 6.7-6.6 7.1.5.4 1 1.3 1 2.6v3.8"></path></svg>',
    linkedin: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"></rect><path d="M8 10v6M8 7.5v.1M12 16v-3.3c0-1.5.8-2.6 2.3-2.6s2.2 1.1 2.2 2.6V16M12 10v6"></path></svg>',
    devpost: '<span aria-hidden="true">DP</span>',
    video: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m10 9 5 3-5 3z"></path></svg>',
    demo: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8"></path></svg>',
    paper: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h6"></path></svg>',
    submission: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6zM14 3v5h5M9 13h6M9 17h4"></path><path d="m9 8 3 3 4-4"></path></svg>',
    conference: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5h16v11H4zM8 20h8M12 16v4M8 9h8M8 12h5"></path></svg>'
  };

  return icons[type] || icons.demo;
}

function projectResources(project) {
  return (project.links || []).map(link => `
    <a class="project-resource-link project-resource-${link.type}" href="${link.url}" target="_blank" rel="noreferrer" aria-label="${link.label}" title="${link.label}">
      ${resourceIcon(link.type)}
    </a>
  `).join('');
}

function projectCard(project) {
  const tags = project.tags.map(tag => `<span class="tech-tag">${tag}</span>`).join('');
  const resources = projectResources(project);

  return `
    <article class="project-card">
      <span class="project-type">${project.type}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-bottom">
        <div class="tech-tags">${tags}</div>
        <div class="project-actions">${resources}</div>
      </div>
    </article>
  `;
}

const featured = document.querySelector('#featured-projects');
if (featured) featured.innerHTML = projects.slice(0, 3).map(projectCard).join('');

const all = document.querySelector('#all-projects');
if (all) all.innerHTML = projects.map(projectCard).join('');

const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle) toggle.addEventListener('click', () => links.classList.toggle('open'));

const tocLinks = [...document.querySelectorAll('.page-toc a')];
const tocSections = tocLinks
  .map(link => document.querySelector(link.getAttribute('href')))
  .filter(Boolean);

if (tocLinks.length && tocSections.length) {
  const updateToc = () => {
    let currentSection = tocSections[0];
    tocSections.forEach(section => {
      if (section.getBoundingClientRect().top <= 150) currentSection = section;
    });

    tocLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#${currentSection.id}`);
    });
  };

  updateToc();
  window.addEventListener('scroll', updateToc, { passive: true });
}
