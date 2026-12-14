import { MessagesSquare, ShoppingBag, UserSearch } from 'lucide-react';

import ChikinCorner1 from '../assets/project_images/ChikinCorner-images/ChikinCornerPage1.jpg';
import ClusteraLDA1 from '../assets/project_images/Clustera-images/LDApage1.JPG';
import Interpreter1 from '../assets/project_images/LOLCode-Interpreter-images/interpreter1.png';
import TrackIt1 from '../assets/project_images/TrackIt-images/TrackItPage1.JPG';
import Velin1 from '../assets/project_images/Velin-images/VelinPage1.png';

// Projects in display order, worded as on the CV where it lists them. A card shows `summary`, or `points`
// when the CV gives several; `about` keeps the older, longer description. `label` is the small tag above the
// name, `hue` the card's colour, `featured` the wide card, `hidden` keeps a project off the page. A project
// without a screenshot shows `icon` instead.
const data = {
    projects: [
        {
            name: 'Velin',
            label: 'Personal project',
            featured: true,
            cover: Velin1,
            coverAlt: "Velin's start screen, where you drop a PDF to edit it privately in the browser",
            summary:
                'Built a fully client-side PDF editor with no server-side processing, so files never leave the browser; supports text editing, signatures and images, annotations, form filling, and page management.',
            about:
                "Velin: A browser-based PDF editor that runs entirely client-side — no uploads, no servers, no accounts. Organize pages (remove, reorder, rotate, extract), add formatted text, draw or upload signatures, and create freehand annotations, then export the edited PDF, with every operation processed locally in the browser. Built with Next.js and TypeScript, styled with Tailwind CSS and shadcn/ui, using PDF.js for rendering and pdf-lib for writing, with Zustand for state management.",
            tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PDF.js', 'pdf-lib', 'Zustand'],
            links: {
                GitHub: 'https://github.com/rddolor27/Velin',
                Live: 'https://rddolor27.github.io/Velin/',
            },
        },
        {
            name: 'Maid in Doha',
            label: 'Freelance project',
            hue: 'hue-blue',
            icon: UserSearch,
            points: [
                'Building a domestic worker hiring platform for the Qatar market across three repositories (NestJS backend, Next.js client site with landing page, and Next.js admin panel) alongside one junior engineer; now production-ready.',
                'Integrated Google Gemini with PDF parsing to extract structured candidate data from uploaded maid resumes (PDF and image formats) and auto-fill candidate profiles, plus image optimization and resizing.',
                'Set up the GCP project and infrastructure from scratch (Cloud Run, Cloud SQL (PostgreSQL), Cloud Storage) with a dedicated CI/CD pipeline for each repository.',
            ],
            tech: ['NestJS', 'Next.js', 'PostgreSQL', 'Gemini API', 'Google Cloud'],
            links: {},
        },
        {
            name: 'Chikin Corner',
            label: 'Freelance project',
            hue: 'hue-amber',
            cover: ChikinCorner1,
            coverAlt: "Chikin Corner's home page: the headline Everyday is Chikin Day!, today's hours and an Order on Messenger button",
            summary:
                'Built the live website for Chikin Corner, a boneless fried chicken shop near UPLB in Los Baños, with the menu and 13 flavors, ordering through Messenger and GrabFood, party orders, hours and directions, and a small browser mini-game.',
            tech: ['Next.js', 'Tailwind CSS'],
            links: {
                Live: 'https://chikincorner.com',
            },
        },
        {
            name: 'Hulya',
            label: 'In progress',
            hue: 'hue-lime',
            icon: ShoppingBag,
            summary: 'Building (in progress) a custom Shopify landing page in Liquid where customers order via Shopify checkout.',
            tech: ['Shopify', 'Liquid'],
            links: {},
        },
        {
            name: 'TrackIt',
            hue: 'hue-cyan',
            cover: TrackIt1,
            coverAlt: 'TrackIt dashboard with income, expenses and spending by category',
            summary:
                'Built a personal finance dashboard featuring interactive charts, CRUD functionality, and JWT-based authentication, deployed on Vercel with a PostgreSQL database and backend on Render.',
            about: "TrackIt: An online web application that allows users to track and visualize their overall expenses. The application is built using Next.js and Tailwind CSS for the frontend, with D3.js for visualization components. The backend is developed using Java Spring Boot, providing RESTful API services along with JWT authentication and authorization. PostgreSQL is used as the database to store user data and expenses.",
            tech: ['Next.js', 'D3.js', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL'],
            links: {
                GitHub: 'https://github.com/rddolor27/Financial-Tracker',
            },
        },
        {
            name: 'Clustera',
            hue: 'hue-coral',
            cover: ClusteraLDA1,
            coverAlt: "Clustera's topic summary with topics, coherence scores and a cluster chart",
            summary:
                'Web-based NLP application that ingests text data (e.g., Reddit posts), performs topic modeling, clustering, and text classification (83.39% accuracy), and generates visual insights to interpret unstructured content.',
            about:
                "A web application made with React and Django that serves as a tool for document or textual analysis, utilizing topic techniques for classification, clustering and generation of topics. This is a Special Problem which is one of the finalrequirements to finish the Computer Science program of UPLB, which is equivalent to a thesis or Capstone Project.",
            tech: ['React', 'D3.js', 'Tailwind CSS', 'Django', 'Scikit-Learn', 'Gensim', 'Amazon EC2'],
            links: {
                GitHub: 'https://github.com/rddolor27/Clustera',
            },
        },
        {
            name: 'Link',
            hue: 'hue-green',
            icon: MessagesSquare,
            summary: 'Developed a social media web application with JWT-secured CRUD APIs, hosted on Vercel and MongoDB Atlas.',
            about:
                'A Social Media application mirroring Facebook which can create, update, delete, and read posts. Created using React.js for the frontend and Node.js and Express for the backend, implementing full CRUD operations.',
            tech: ['React', 'Material UI', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB'],
            links: {
                GitHub: 'https://github.com/rddolor27/Link',
            },
        },
        {
            name: 'LOL Code Interpreter',
            hue: 'hue-amber',
            cover: Interpreter1,
            coverAlt: 'LOL Code Interpreter showing source code, a token table and a symbol table',
            summary:
                'An interpreter made with Python for the programming language LOL, with a graphical user interface, a lexical analyzer and a syntax analyzer.',
            about: 'An Interpreter made with Python for the programming language LOL. It has a Graphical User Interface, Lexical Analyzer and Syntax Analyze',
            tech: ['Python'],
            links: {},
        },
    ],
};

export default data;
