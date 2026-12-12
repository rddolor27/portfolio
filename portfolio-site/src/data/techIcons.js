import {
    SiClaude, SiCursor, SiD3, SiDjango, SiDocker, SiDrizzle, SiExpo, SiExpress, SiFirebase, SiGit,
    SiGithubactions, SiGooglecloud, SiGooglegemini, SiGraphql, SiJavascript, SiJira, SiMongodb, SiMui, SiMysql,
    SiNestjs, SiNextdotjs, SiNgrok, SiNodedotjs, SiOpenjdk, SiPostgresql, SiPostman, SiPuppeteer, SiPython,
    SiReact, SiScikitlearn, SiSelenium, SiSentry, SiShopify, SiSpringboot, SiSqlite, SiStripe, SiTailwindcss,
    SiTypeorm, SiTypescript,
} from 'react-icons/si';
import { Database } from 'lucide-react';

import AwsIcon from '../assets/stack_image_icons/aws.png';
import GensimIcon from '../assets/stack_image_icons/gensim.png';

// The logo for each tool, in its own brand colour. A tool missing here shows as a plain text chip.
const techIcons = {
    TypeScript: { Icon: SiTypescript, color: '#3178C6' },
    JavaScript: { Icon: SiJavascript, color: '#E4B400' },
    Python: { Icon: SiPython, color: '#3776AB' },
    Java: { Icon: SiOpenjdk, color: '#E76F00' },
    SQL: { Icon: Database, color: '#3C4257' },
    React: { Icon: SiReact, color: '#149ECA' },
    'React Native': { Icon: SiReact, color: '#149ECA' },
    'Next.js': { Icon: SiNextdotjs, color: '#111111' },
    Expo: { Icon: SiExpo, color: '#000020' },
    'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
    'Material UI': { Icon: SiMui, color: '#007FFF' },
    'D3.js': { Icon: SiD3, color: '#F9A03C' },
    'Node.js': { Icon: SiNodedotjs, color: '#5FA04E' },
    'Express.js': { Icon: SiExpress, color: '#111111' },
    NestJS: { Icon: SiNestjs, color: '#E0234E' },
    'Spring Boot': { Icon: SiSpringboot, color: '#6DB33F' },
    Django: { Icon: SiDjango, color: '#0C4B33' },
    GraphQL: { Icon: SiGraphql, color: '#E10098' },
    PostgreSQL: { Icon: SiPostgresql, color: '#4169E1' },
    MySQL: { Icon: SiMysql, color: '#4479A1' },
    SQLite: { Icon: SiSqlite, color: '#003B57' },
    MongoDB: { Icon: SiMongodb, color: '#47A248' },
    TypeORM: { Icon: SiTypeorm, color: '#FE0803' },
    Drizzle: { Icon: SiDrizzle, color: '#1A1A1A' },
    Puppeteer: { Icon: SiPuppeteer, color: '#40B5A4' },
    Selenium: { Icon: SiSelenium, color: '#43B02A' },
    'Scikit-Learn': { Icon: SiScikitlearn, color: '#F7931E' },
    Gensim: { src: GensimIcon },
    AWS: { src: AwsIcon },
    'Amazon EC2': { src: AwsIcon },
    Docker: { Icon: SiDocker, color: '#2496ED' },
    Postman: { Icon: SiPostman, color: '#FF6C37' },
    Jira: { Icon: SiJira, color: '#0052CC' },
    Cursor: { Icon: SiCursor, color: '#111111' },
    Ngrok: { Icon: SiNgrok, color: '#1F1E37' },
    'GitHub Actions': { Icon: SiGithubactions, color: '#2088FF' },
    Sentry: { Icon: SiSentry, color: '#362D59' },
    'Gemini API': { Icon: SiGooglegemini, color: '#8E75B2' },
    'Claude Code': { Icon: SiClaude, color: '#D97757' },
    'Google Cloud': { Icon: SiGooglecloud, color: '#4285F4' },
    Firebase: { Icon: SiFirebase, color: '#DD2C00' },
    Shopify: { Icon: SiShopify, color: '#7AB55C' },
    Stripe: { Icon: SiStripe, color: '#635BFF' },
    Git: { Icon: SiGit, color: '#F05032' },
};

export default techIcons;
