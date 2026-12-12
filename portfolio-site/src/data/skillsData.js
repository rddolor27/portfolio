import { CloudUpload, CodeXml, Database, Layers, ScanSearch, Sparkles } from 'lucide-react';

// Tools in the CV's six groups. Each name gets its logo from techIcons.js; a name without one shows as a
// plain chip.
const skillGroups = [
    {
        name: 'Languages',
        hue: 'hue-blue',
        Icon: CodeXml,
        items: ['JavaScript', 'TypeScript', 'Python', 'Java', 'SQL', 'GraphQL', 'Liquid'],
    },
    {
        name: 'Frameworks and libraries',
        hue: 'hue-cyan',
        Icon: Layers,
        items: ['React', 'React Native', 'Expo', 'Next.js', 'NestJS', 'Express.js', 'Django', 'Spring Boot', 'Tailwind CSS', 'D3.js', 'pdf-lib'],
    },
    {
        name: 'Web scraping',
        hue: 'hue-coral',
        Icon: ScanSearch,
        items: ['Camoufox', 'Puppeteer', 'Selenium', 'Sequentum', 'Residential proxies', 'TLS fingerprinting', 'Akamai bypass'],
    },
    {
        name: 'Cloud and DevOps',
        hue: 'hue-lime',
        Icon: CloudUpload,
        items: ['Google Cloud', 'Cloud Run', 'Cloud SQL', 'Compute Engine', 'Cloud Storage', 'AWS', 'Docker', 'GitHub Actions'],
    },
    {
        name: 'Databases and ORMs',
        hue: 'hue-amber',
        Icon: Database,
        items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'TypeORM', 'Drizzle'],
    },
    {
        name: 'AI and developer tools',
        hue: 'hue-green',
        Icon: Sparkles,
        items: ['Gemini API', 'Claude Code', 'Cursor', 'Git', 'Sentry', 'Postman', 'Jira', 'Ngrok', 'Visual Studio'],
    },
];

export default skillGroups;
