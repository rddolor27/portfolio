import ClusteraUpload from '../assets/project_images/Clustera-images/UploadPage.JPG';
import ClusteraLDA1 from '../assets/project_images/Clustera-images/LDApage1.JPG';
import ClusteraLDA2 from '../assets/project_images/Clustera-images/LDApage2.JPG';
import ClusteraLDA3 from '../assets/project_images/Clustera-images/LDApage3.JPG';
import ClusteraLDA4 from '../assets/project_images/Clustera-images/LDApage4.JPG';
import ClusteraLDA5 from '../assets/project_images/Clustera-images/LDApage5.JPG';
import ClusteraLDA6 from '../assets/project_images/Clustera-images/LDApage6.JPG';
import ClusteraLDA7 from '../assets/project_images/Clustera-images/LDApage7.JPG';
import ClusteraLDA8 from '../assets/project_images/Clustera-images/LDApage8.JPG';
import ClusteraLDA9 from '../assets/project_images/Clustera-images/LDApage9.JPG';
import ClusteraLDA10 from '../assets/project_images/Clustera-images/LDApage10.JPG';
import ClusteraLDA11 from '../assets/project_images/Clustera-images/LDApage11.JPG';
import TestImage from '../assets/project_images/Test.JPG';
import Interpreter1 from '../assets/project_images/LOLCode-Interpreter-images/interpreter1.png';
import TrackIt1 from '../assets/project_images/TrackIt-images/TrackItPage1.JPG';
import TrackIt2 from '../assets/project_images/TrackIt-images/TrackItPage2.JPG';
import TrackIt3 from '../assets/project_images/TrackIt-images/TrackItPage3.JPG';
import TrackIt4 from '../assets/project_images/TrackIt-images/TrackItPage4.JPG';
import Velin1 from '../assets/project_images/Velin-images/VelinPage1.png';
import Velin2 from '../assets/project_images/Velin-images/VelinPage2.png';

// Projects in display order. `summary` is the short line on the card; `about` keeps the full description.
// `hue` picks the card's colour. `featured` gets the wide card; `hidden` keeps a project off the page.
const data = {
    projects: [
        {
            name: 'Velin',
            featured: true,
            cover: Velin1,
            coverAlt: "Velin's start screen, where you drop a PDF to edit it privately in the browser",
            images: [Velin1, Velin2],
            summary:
                'A browser-based PDF editor that runs entirely client-side — no uploads, no servers, no accounts. Organize pages, add formatted text, draw or upload signatures, and create freehand annotations, then export the edited PDF.',
            about:
                "Velin: A browser-based PDF editor that runs entirely client-side — no uploads, no servers, no accounts. Organize pages (remove, reorder, rotate, extract), add formatted text, draw or upload signatures, and create freehand annotations, then export the edited PDF, with every operation processed locally in the browser. Built with Next.js and TypeScript, styled with Tailwind CSS and shadcn/ui, using PDF.js for rendering and pdf-lib for writing, with Zustand for state management.",
            tech: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PDF.js', 'pdf-lib', 'Zustand'],
            links: {
                GitHub: 'https://github.com/rddolor27/Velin',
                Live: 'https://rddolor27.github.io/Velin/',
            },
        },
        {
            name: 'TrackIt',
            hue: 'hue-cyan',
            cover: TrackIt1,
            coverAlt: 'TrackIt dashboard with income, expenses and spending by category',
            images: [TrackIt1, TrackIt2, TrackIt3, TrackIt4],
            summary: 'An online web application that allows users to track and visualize their overall expenses.',
            about: "TrackIt: An online web application that allows users to track and visualize their overall expenses. The application is built using Next.js and Tailwind CSS for the frontend, with D3.js for visualization components. The backend is developed using Java Spring Boot, providing RESTful API services along with JWT authentication and authorization. PostgreSQL is used as the database to store user data and expenses.",
            tech: ['Next.js', 'D3.js', 'Tailwind CSS', 'Spring Boot', 'PostgreSQL'],
            links: {},
        },
        {
            name: 'Clustera',
            hue: 'hue-coral',
            cover: ClusteraLDA1,
            coverAlt: "Clustera's topic summary with topics, coherence scores and a cluster chart",
            images: [
                ClusteraUpload,
                ClusteraLDA1,
                ClusteraLDA2,
                ClusteraLDA3,
                ClusteraLDA4,
                ClusteraLDA5,
                ClusteraLDA6,
                ClusteraLDA7,
                ClusteraLDA8,
                ClusteraLDA9,
                ClusteraLDA10,
                ClusteraLDA11,
            ],
            summary:
                'A tool for document or textual analysis, utilizing topic techniques for classification, clustering and generation of topics.',
            about:
                "A web application made with React and Django that serves as a tool for document or textual analysis, utilizing topic techniques for classification, clustering and generation of topics. This is a Special Problem which is one of the finalrequirements to finish the Computer Science program of UPLB, which is equivalent to a thesis or Capstone Project.",
            tech: ['React', 'D3.js', 'Tailwind CSS', 'Django', 'AWS'],
            links: {},
        },
        {
            name: 'LOL Code Interpreter',
            hue: 'hue-amber',
            cover: Interpreter1,
            coverAlt: 'LOL Code Interpreter showing source code, a token table and a symbol table',
            images: [Interpreter1],
            summary:
                'An interpreter made with Python for the programming language LOL, with a graphical user interface, a lexical analyzer and a syntax analyzer.',
            about: 'An Interpreter made with Python for the programming language LOL. It has a Graphical User Interface, Lexical Analyzer and Syntax Analyze',
            tech: ['Python'],
            links: {},
        },
        {
            name: 'Social Media Application',
            // placeholder screenshots only; shown again once it has real ones
            hidden: true,
            images: [TestImage, TestImage, TestImage, TestImage],
            summary: 'A Social Media application mirroring Facebook which can create, update, delete, and read posts.',
            about:
                'A Social Media application mirroring Facebook which can create, update, delete, and read posts. Created using React.js for the frontend and Node.js and Express for the backend, implementing full CRUD operations.',
            tech: ['React', 'Node.js', 'Express.js'],
            links: {},
        },
    ],
};

export default data;
