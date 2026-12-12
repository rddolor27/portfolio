import { BrainCircuit, CloudUpload, CodeXml, Database, MonitorSmartphone, Server } from 'lucide-react';

// Tools grouped by the job they do. Each name gets its logo from techIcons.js.
const skillGroups = [
    {
        name: 'Languages',
        hue: 'hue-blue',
        Icon: CodeXml,
        items: ['TypeScript', 'JavaScript', 'Python', 'Java', 'SQL', 'C', 'C++', 'Rust'],
    },
    {
        name: 'Front end',
        hue: 'hue-cyan',
        Icon: MonitorSmartphone,
        items: ['React', 'Next.js', 'React Native', 'Expo', 'Tailwind CSS', 'HTML', 'CSS', 'D3.js', 'Flutter'],
    },
    {
        name: 'Back end',
        hue: 'hue-green',
        Icon: Server,
        items: ['Node.js', 'Express.js', 'NestJS', 'Spring Boot', 'Django', 'GraphQL'],
    },
    {
        name: 'Data',
        hue: 'hue-amber',
        Icon: Database,
        items: ['PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'TypeORM', 'Drizzle'],
    },
    {
        name: 'Automation and ML',
        hue: 'hue-coral',
        Icon: BrainCircuit,
        items: ['Puppeteer', 'Selenium', 'Scikit-Learn', 'Gensim', 'OpenCV'],
    },
    {
        name: 'Cloud and shipping',
        hue: 'hue-lime',
        Icon: CloudUpload,
        items: ['AWS', 'Google Cloud', 'Firebase', 'Shopify', 'Git'],
    },
];

export default skillGroups;
