import Resume from '../assets/Dolor-Resume.pdf';

// Who Rd is and where to reach them. Shared by the hero, About and Contact.
const profile = {
    name: 'Rd Dolor',
    role: 'Full-stack developer',
    tagline: 'Web scraping and AI/LLM enthusiast',
    email: 'radolor@up.edu.ph',
    github: 'https://github.com/rddolor27',
    linkedin: 'https://www.linkedin.com/in/ronel-dylan-joshua-a-dolor-4b3b37206/',
    resume: Resume,
    resumeFileName: 'Dolor-Resume.pdf',
    // update when the PDF changes
    resumeSize: 'PDF, 185 KB',
    bio: {
        statement:
            "Hi, I'm RD, a Computer Science graduate from the University of the Philippines Los Baños and a full-stack developer. I build production systems end to end — POS platforms, admin dashboards, REST and GraphQL APIs, data-scraping automation, and finance tools — with technologies like React, Next.js, NestJS, Spring Boot, and PostgreSQL.",
        // the words set in the accent colour
        highlight: 'end to end',
        more: "I'm also drawn to Machine Learning and Data Analytics, and I enjoy turning complex problems into reliable, well-built software.",
    },
};

export default profile;
