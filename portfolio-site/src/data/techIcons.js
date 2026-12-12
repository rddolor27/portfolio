import {
    SiC, SiCplusplus, SiCss, SiD3, SiDjango, SiDrizzle, SiExpo, SiExpress, SiFirebase, SiFlutter, SiGit,
    SiGooglecloud, SiGraphql, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNestjs, SiNextdotjs, SiNodedotjs,
    SiOpencv, SiOpenjdk, SiPostgresql, SiPuppeteer, SiPython, SiReact, SiRust, SiScikitlearn, SiSelenium,
    SiShopify, SiSpringboot, SiSqlite, SiStripe, SiTailwindcss, SiTypeorm, SiTypescript,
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
    C: { Icon: SiC, color: '#5C6BC0' },
    'C++': { Icon: SiCplusplus, color: '#00599C' },
    Rust: { Icon: SiRust, color: '#1B1B1B' },
    React: { Icon: SiReact, color: '#149ECA' },
    'React Native': { Icon: SiReact, color: '#149ECA' },
    'Next.js': { Icon: SiNextdotjs, color: '#111111' },
    Expo: { Icon: SiExpo, color: '#000020' },
    'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
    HTML: { Icon: SiHtml5, color: '#E34F26' },
    CSS: { Icon: SiCss, color: '#1572B6' },
    'D3.js': { Icon: SiD3, color: '#F9A03C' },
    Flutter: { Icon: SiFlutter, color: '#02569B' },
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
    OpenCV: { Icon: SiOpencv, color: '#5C3EE8' },
    AWS: { src: AwsIcon },
    'Google Cloud': { Icon: SiGooglecloud, color: '#4285F4' },
    Firebase: { Icon: SiFirebase, color: '#DD2C00' },
    Shopify: { Icon: SiShopify, color: '#7AB55C' },
    Stripe: { Icon: SiStripe, color: '#635BFF' },
    Git: { Icon: SiGit, color: '#F05032' },
};

export default techIcons;
