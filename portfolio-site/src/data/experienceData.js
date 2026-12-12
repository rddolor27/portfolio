// Work history, newest first. `tech` lists only the tools that job's own points name.
const experience = [
    {
        role: 'Full Stack Developer',
        company: 'Kulay',
        type: 'Contract',
        setting: 'Remote',
        location: 'Pasig, Manila',
        period: 'Nov 2024 – Present',
        points: [
            'Built and deployed a Point-of-Sale (POS) system with a web-based admin dashboard for configuration and management, deployed on GCP.',
            'Developed the BIR-compliant reporting module (14 reports) that helped secure POS approval & certification from the BIR, with offline/online operation and data syncing.',
            'Integrated GrabFood Partner APIs — 9 webhook listeners and 15+ API routes — for real-time order syncing and transaction logging with multi-tenant support.',
            'Integrated PayMongo for QRPH payments, including signature validation for transaction integrity and authenticity.',
            'Developed 40+ REST APIs in NestJS (TypeORM/PostgreSQL) and 30+ data-access services with Drizzle for the embedded SQLite.',
        ],
        tech: ['NestJS', 'TypeORM', 'PostgreSQL', 'Drizzle', 'SQLite', 'Google Cloud', 'PayMongo'],
    },
    {
        role: 'Junior Full Stack Developer',
        company: 'Pro-Serve Corporate Support',
        type: 'Full-time',
        setting: 'Hybrid',
        location: 'Ortigas, Manila',
        period: 'Oct 2024 – Present',
        points: [
            "Built automation agents and scrapers with Sequentum, Selenium, and Puppeteer across major retailers (Home Depot, Amazon, Lowe's, Acenet), handling 200 to 100,000+ products.",
            'Built a NestJS API with validation and upsert logic importing 1,000–2,000+ product-sales records per week into MySQL, saving ~10 hours/month of manual data entry.',
            'Automated retailer report generation (~6× faster — seconds instead of ~30 minutes) with timeframe-based reporting.',
            'Assisted in integrating Google/Microsoft OAuth and Stripe payments, plus debugging and shipping new features.',
            'Helped build 7 Shopify e-commerce sites, customizing storefronts with Liquid and adding validated forms with app integrations.',
        ],
        tech: ['NestJS', 'MySQL', 'Selenium', 'Puppeteer', 'Shopify', 'Stripe'],
    },
    {
        role: 'Back-end Developer Intern',
        company: 'LOPhils Incorporated',
        type: 'Full-time',
        setting: 'Remote',
        location: 'Quezon City, Manila',
        period: 'Jul – Aug 2023',
        points: [
            'Collaborated with a development team to build a web application deployed on AWS.',
            'Updated GraphQL services and implemented 2FA, fixing UI and functionality issues for a smoother, more secure, and reliable experience.',
        ],
        tech: ['GraphQL', 'AWS'],
    },
];

export const education = {
    degree: 'BS Computer Science',
    school: 'University of the Philippines Los Baños',
};

export default experience;
