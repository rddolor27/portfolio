// Work history, newest first, worded as on the CV. One entry per company; a promotion shows as a second
// role. `tech` lists only the tools that company's own points name.
const experience = [
    {
        company: 'Kulay',
        setting: 'Remote',
        location: 'Pasig, Manila',
        period: 'Nov 2024 – Present',
        roles: [
            {
                title: 'Senior Software Developer',
                type: 'Full-time',
                period: 'Apr 2026 – Present',
                points: [
                    'Help lead and mentor 3 junior developers: break down features into tasks, plan and assign work, and review pull requests across the POS, admin dashboard, and backend codebases.',
                    'Develop idempotent features for a POS platform serving 600+ merchants and PHP 100M+ in monthly volume (~60K transactions/month) across the React Native (Expo) app, admin dashboard, and NestJS APIs.',
                    'Maintain the POS calculation engine (VAT/tax, service charges, totals) with 300+ tests and Sentry error logging, and built promos, item-level discounts and refunds, and analytics dashboards.',
                    "Own production APK releases and the POS app's GitHub Actions CI/CD pipeline, whose on-demand dev APK builds cut wait times by ~50%, freeing up a developer; also support GCP backend deployments.",
                    'Integrated Firebase Cloud Messaging (FCM) between the super admin and POS devices for targeted push notifications, order/event alerts, and remote commands such as data sync.',
                    'Resolve live production issues in syncing, GrabFood, and QRPH (now 500+ payments/day) via Cloud Logging for 99.9% uptime, and cut report/API query times by ~97% with indexing and removing eager loading.',
                ],
            },
            {
                title: 'Full Stack Developer',
                type: 'Contract',
                period: 'Nov 2024 – Mar 2026',
                points: [
                    'Built and deployed a Point-of-Sale (POS) system in React Native (Expo) for dedicated POS terminals, plus a web-based admin dashboard for system configuration and management, on GCP.',
                    'Developed the BIR-compliant reporting module (14 reports), key to securing POS approval & certification from BIR, and built the offline/online syncing module for operation during outages.',
                    'Implemented GrabFood Partner APIs with 9 webhook listeners plus 15+ API routes for real-time order syncing and transaction logging, with multi-tenant support.',
                    'Integrated PayMongo APIs to enable QRPH payments, processing 10K+ transactions (PHP 5M+) by March 2026, with signature validation for transaction integrity and authenticity.',
                    'Developed 70+ REST APIs in NestJS using TypeORM (PostgreSQL) and implemented 30+ Point-of-sale data-access services using Drizzle for the POS-embedded SQLite.',
                ],
            },
        ],
        tech: [
            'React Native', 'Expo', 'NestJS', 'TypeORM', 'PostgreSQL', 'Drizzle', 'SQLite', 'Firebase', 'Sentry',
            'GitHub Actions', 'Google Cloud', 'PayMongo',
        ],
    },
    {
        company: 'E3',
        setting: 'Remote',
        period: 'Apr 2026 – Present',
        roles: [
            {
                title: 'Full Stack Developer',
                type: 'Part-time',
                period: 'Apr 2026 – Present',
                points: [
                    "Built solo, end-to-end a scraping platform (Next.js, NestJS, custom orchestrator, scraper workers) that collects 1M+ products with store-level inventory across 2,000+ stores from Home Depot, Lowe's, and more.",
                    "Bypassed Akamai Bot Manager on Home Depot and Lowe's using Camoufox, TLS fingerprinting, cookie/sensor handling, reverse-engineered internal APIs, and residential proxies.",
                    'Built a custom orchestrator that schedules, distributes, and tracks scrape jobs across scraper workers, completing full 1M+ product refreshes in 1–3 days for monthly and on-demand runs.',
                    'Deployed on GCP using Compute Engine VMs and Cloud Run, with Cloud SQL (PostgreSQL) as the product and inventory data store.',
                ],
            },
        ],
        tech: ['Next.js', 'NestJS', 'Camoufox', 'Google Cloud', 'Compute Engine', 'Cloud Run', 'Cloud SQL', 'PostgreSQL'],
    },
    {
        company: 'Pro-Serve Corporate Support',
        setting: 'Hybrid',
        location: 'Ortigas, Manila',
        period: 'Oct 2024 – Apr 2026',
        roles: [
            {
                title: 'Junior Full Stack Developer',
                type: 'Full-time',
                period: 'Oct 2024 – Apr 2026',
                points: [
                    "Built scraping agents and scripts with Sequentum, Selenium, and Puppeteer to collect structured data from major retailers (Home Depot, Amazon, Lowe's, Acenet, etc.), handling 200 to 100,000+ products.",
                    'Built a NestJS API with validation and upsert logic to import 1,000–2,000+ weekly product-sales records into MySQL, replacing spreadsheet data entry and saving ~10 hours/month.',
                    'Automated retailer report generation in the NestJS pipeline, reducing report time from ~30 minutes to seconds (~6× faster) and enabling timeframe-based reporting, fully eliminating manual report creation.',
                    'Assisted in integrating Google and Microsoft OAuth authentication and Stripe for payments in a web-based application, while also debugging issues, implementing fixes, and contributing to new features.',
                    'Helped develop 7 Shopify e-commerce websites, building custom Liquid pages, validated forms, and app integrations.',
                ],
            },
        ],
        tech: ['NestJS', 'MySQL', 'Sequentum', 'Selenium', 'Puppeteer', 'Shopify', 'Liquid', 'Stripe'],
    },
    {
        company: 'LOPhils Incorporated',
        setting: 'Remote',
        location: 'Quezon City, Manila',
        period: 'Jul – Aug 2023',
        roles: [
            {
                title: 'Back-end Developer Intern',
                type: 'Full-time',
                period: 'Jul – Aug 2023',
                points: [
                    'Collaborated with a development team to build a web-based application deployed on AWS.',
                    'Updated GraphQL services, implemented 2FA, and fixed UI and functionality issues for a more secure experience.',
                ],
            },
        ],
        tech: ['GraphQL', 'AWS'],
    },
];

export const education = {
    degree: 'Bachelor of Science in Computer Science',
    school: 'University of the Philippines Los Baños',
    period: 'Jan 2019 – Aug 2024',
    honors: ['Honor Roll', 'GWA 1.94'],
};

export default experience;
