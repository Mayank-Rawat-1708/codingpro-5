// ============================================================
// CodingPro — Site Data
// All content centralised here. Swap placeholder curriculum
// with real content in the CURRICULUM object below.
// ============================================================

// ── Stats ────────────────────────────────────────────────────
export const STATS = [
  { value: 500,  suffix: "+", label: "Students Enrolled"  },
  { value: 98,   suffix: "%", label: "Placement Rate"     },
  { value: 100,  suffix: "+", label: "Industry Partners"  },
  { value: 15,   suffix: "+", label: "States Covered"     },
];

// ── Recognition ──────────────────────────────────────────────
export const RECOGNITIONS = [
  "UGC Approved", "NSDC Recognised", "Times of India",
  "Economic Times", "IIT-IIM Faculty", "ISRO Partner",
  "IBM Collaboration", "AI Campus Certified",
];

// ── Programs ─────────────────────────────────────────────────
export const PROGRAMS = [
  {
    id: "btech", icon: "🎓", title: "B.Tech", duration: "4 Years",
    desc: "8 specializations · Industry internships from Year 2 · UGC approved",
    tags: ["CSE", "AI/ML", "Data Science", "IT", "Big Data"],
    color: "#eff6ff", accent: "#2563eb",
  },
  {
    id: "bca", icon: "💻", title: "BCA", duration: "3 Years",
    desc: "Application & software development focus · 3 specializations",
    tags: ["Full Stack", "Cloud & DevOps", "Mobile Dev"],
    color: "#f0fdf4", accent: "#16a34a",
  },
  {
    id: "emba", icon: "📈", title: "Executive MBA", duration: "1 Year",
    desc: "For working professionals · 3 yrs experience required",
    tags: ["Tech Leadership", "AI for Business"],
    color: "#fefce8", accent: "#ca8a04",
  },
];

// ── Features ─────────────────────────────────────────────────
export const FEATURES = [
  { icon: "🧠", title: "IIT-IIM Curriculum",     desc: "Designed by IIT and IIM graduates — the same rigour, now accessible across India." },
  { icon: "🏭", title: "Guaranteed Internships",  desc: "Internships from 2nd year with ISRO, IBM, and 100+ partner companies." },
  { icon: "🤖", title: "AI Learning Tools",       desc: "World's first GenAI interviewer, AI resume builder, and smart assessment platform." },
  { icon: "📱", title: "Learning App 24/7",       desc: "Recorded lectures, in-app coding, quizzes, flashcards, and digital library — anytime." },
  { icon: "🔬", title: "Advanced Virtual Labs",   desc: "Cloud-based labs accessible from anywhere — infinite project size, no hardware needed." },
  { icon: "🎯", title: "100% Placement Support",  desc: "Dedicated placement cell with mock interviews, resume workshops, and direct referrals." },
  { icon: "🌐", title: "Global Readiness",        desc: "GRE/GMAT preparation, international challenges, and a globally-minded curriculum." },
  { icon: "🏆", title: "Structured Pedagogy",     desc: "A deliberate, outcome-driven curriculum that builds skill progressively — semester by semester." },
];

// ── AI Tools ─────────────────────────────────────────────────
export const AI_TOOLS = [
  {
    id: "lab", icon: "🔬", title: "Virtual Labs",
    headline: "Access Anytime, Anywhere",
    points: [
      "Cloud-based execution — no local setup",
      "Simulations and instant feedback",
      "Advanced scenarios not feasible in physical labs",
      "Infinite project size & AI-enabled keyboard overlay",
    ],
  },
  {
    id: "app", icon: "📱", title: "Learning App",
    headline: "Everything You Need to Learn",
    points: [
      "Recorded lectures with chapter markers",
      "In-app coding IDE & in-app quizzes",
      "Flashcards & evaluation reports",
      "Digital library & adaptive learning paths",
    ],
  },
  {
    id: "resume", icon: "📄", title: "AI Resume Builder",
    headline: "Land the Interview",
    points: [
      "Tailored to your skills and target role",
      "ATS-optimised formatting",
      "Professionalism score & suggestions",
      "Download in PDF / DOCX instantly",
    ],
  },
  {
    id: "interview", icon: "🎤", title: "AI Interviewer",
    headline: "World's First GenAI Interviewer",
    points: [
      "Real-time feedback on your answers",
      "Built by IIT-IIM graduates",
      "Domain-specific question bank",
      "Unlimited mock interview sessions",
    ],
  },
];

// ── Mentors ──────────────────────────────────────────────────
export const MENTORS = [
  { name: "Dr. Rajiv Sharma",    role: "ML Research",       company: "Ex-Google AI · IIT Delhi",    initials: "RS", color: "#eff6ff" },
  { name: "Priya Nair",          role: "Full Stack Eng.",   company: "Ex-Amazon",                   initials: "PN", color: "#f0fdf4" },
  { name: "Ankit Gupta",         role: "Data Science",      company: "Microsoft · IIT Bombay",      initials: "AG", color: "#fefce8" },
  { name: "Meera Krishnamurthy", role: "Product Strategy",  company: "Flipkart · IIM Ahmedabad",    initials: "MK", color: "#fdf4ff" },
  { name: "Siddharth Joshi",     role: "Embedded Systems",  company: "ISRO",                        initials: "SJ", color: "#fff7ed" },
  { name: "Tanvi Malhotra",      role: "DevOps & Cloud",    company: "Razorpay · IIT Kharagpur",    initials: "TM", color: "#f0f9ff" },
  { name: "Rohan Verma",         role: "Entrepreneurship",  company: "Y Combinator · IIM Calcutta", initials: "RV", color: "#fefce8" },
  { name: "Deepa Pillai",        role: "Cloud Architecture",company: "AWS India · Ex-Infosys",      initials: "DP", color: "#f0fdf4" },
];

// ── Testimonials ──────────────────────────────────────────────
export const TESTIMONIALS = [
  { name: "Aditya Rao",    role: "SDE-II at Razorpay",        program: "B.Tech CSE · 2023",           text: "CodingPro's curriculum is unlike anything I'd seen. The AI interview tool alone got me three offers. The Year 2 internship was the biggest differentiator on my resume.", rating: 5 },
  { name: "Sneha Patel",   role: "Data Analyst at HDFC Bank", program: "B.Tech Data Science · 2024",  text: "I came in with zero coding background. The structured pedagogy and 24/7 app made sure I was never lost. Placed at ₹8.5 LPA before my final semester even ended.", rating: 5 },
  { name: "Vikram Singh",  role: "Product Manager at Zepto",  program: "Executive MBA · 2023",        text: "The EMBA's blend of design thinking, AI, and business fundamentals is exactly what startup life demands. The mentors were genuine practitioners, not just academics.", rating: 5 },
  { name: "Kavya Iyer",    role: "Cloud Engineer at TCS",     program: "BCA Cloud · 2024",            text: "The virtual labs gave me hands-on AWS experience that most freshers spend years trying to get. The DevOps track was ahead of the industry by at least a year.", rating: 5 },
  { name: "Mohammed Zaid", role: "AI Engineer at Swiggy",     program: "B.Tech AI/ML · 2023",         text: "I built production ML pipelines in Year 2. By Year 3 I had two internship offers. CodingPro doesn't teach you to pass exams — it teaches you to build real things.", rating: 5 },
  { name: "Pooja Mehta",   role: "Full Stack Dev at Cred",    program: "BCA Full Stack · 2024",       text: "The MERN curriculum was always current — teaching hooks, GraphQL and TypeScript while other colleges were still on jQuery. My GitHub profile got me hired.", rating: 5 },
];

// ── FAQs ──────────────────────────────────────────────────────
export const FAQS = [
  { q: "What specializations are available in B.Tech?",         a: "B.Tech offers 8 specializations: Computer Science (CSE), Information Technology (IT), Computer Engineering (CE), AI/ML, CSE with AI, CSE with AI/ML, AI & Data Science, and Big Data Analytics." },
  { q: "Who is eligible for the Executive MBA?",                a: "Working professionals with a minimum of 3 years of work experience in any field. It's a 1-year hybrid program designed to accommodate working schedules with HyFlex learning." },
  { q: "When do internships start?",                            a: "Internships are guaranteed from 2nd year. Industry partnerships with ISRO, IBM, and 100+ companies provide real-world opportunities well before graduation." },
  { q: "What makes the AI Interviewer unique?",                 a: "It's the world's first Generative AI-based interviewer, built by IIT-IIM graduates. It provides real-time feedback, an unlimited number of domain-specific sessions, and tracks your improvement over time." },
  { q: "Is the degree UGC approved?",                           a: "Yes. All programs (B.Tech, BCA, EMBA) are UGC approved and recognised by NSDC. The degree is valid for government jobs, higher studies (GRE/GMAT), and corporate placements worldwide." },
  { q: "How is the curriculum kept current?",                   a: "Reviewed and updated every semester based on direct industry feedback from advisory boards of IIT alumni, top engineers, and company leaders. AI modules are updated every 3 months." },
  { q: "What placement support is provided?",                   a: "A dedicated placement cell with personalised career counselling, aptitude prep, communication training, AI resume builder, and the AI Interviewer. 98% placement rate with 100+ hiring partners." },
  { q: "Which cities have partner colleges?",                   a: "Partner colleges in 15+ states including Ahmedabad, Jaipur, Bhopal, Bhubaneswar, and other tier-1 and tier-2 cities across India." },
];

// ── Curriculum Data ───────────────────────────────────────────
export type Subject  = string;
export type Semester = { title: string; subjects: Subject[] };
export type Year     = { title: string; tagline: string; semesters: Semester[]; outcomes: string[] };
export type Spec     = { id: string; icon: string; label: string; short: string; years: Year[] };
export type Program  = { label: string; duration: string; yearCount: number; specs: Spec[] };
export type Programs = Record<string, Program>;

export const CURRICULUM: Programs = {

  /* ═══════════════════════════════════════
     B.TECH — 4 Years, 8 Specializations
  ═══════════════════════════════════════ */
  btech: {
    label: "B.Tech", duration: "4 Years", yearCount: 4,
    specs: [
      {
        id: "cse", icon: "💻", label: "Computer Science (CSE)", short: "CSE",
        years: [
          { title: "Foundation Year", tagline: "Build your CS fundamentals — programming, maths, data structures, digital systems.",
            semesters: [
              { title: "Semester 1", subjects: ["Programming in C", "Mathematics I — Calculus & Linear Algebra", "Physics for Engineers", "Digital Logic Design", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Structures & Algorithms", "Mathematics II — Discrete Maths", "OOP with Java", "Computer Organisation", "Environmental Science"] },
            ], outcomes: ["C & Java proficiency", "DSA fundamentals", "OOP design patterns", "Digital circuits"] },
          { title: "Core Engineering", tagline: "Systems, networks, databases, and professional software engineering.",
            semesters: [
              { title: "Semester 3", subjects: ["Operating Systems", "Database Management Systems", "Computer Networks", "Software Engineering", "Statistics & Probability"] },
              { title: "Semester 4", subjects: ["Design & Analysis of Algorithms", "Theory of Computation", "Compiler Design", "Web Technologies", "Minor Project I"] },
            ], outcomes: ["OS internals", "SQL & NoSQL", "REST APIs", "First industry project"] },
          { title: "Specialization Depth", tagline: "Cloud, mobile, ML fundamentals, and information security.",
            semesters: [
              { title: "Semester 5", subjects: ["Machine Learning Fundamentals", "Cloud Computing (AWS)", "Mobile Application Development", "Information Security", "Industry Internship I"] },
              { title: "Semester 6", subjects: ["Distributed Systems", "Big Data Technologies", "DevOps & CI/CD", "Elective I", "Mini Project II"] },
            ], outcomes: ["ML model deployment", "AWS infrastructure", "Mobile app", "Internship certificate"] },
          { title: "Industry & Capstone", tagline: "Real-world projects, AI deep-dive, and placement-ready portfolio.",
            semesters: [
              { title: "Semester 7", subjects: ["Artificial Intelligence", "System Design", "Elective II", "Placement Preparation", "Industry Internship II"] },
              { title: "Semester 8", subjects: ["Major Capstone Project", "Entrepreneurship & Innovation", "Open Source Contribution", "Technical Seminar", "Exit Assessment"] },
            ], outcomes: ["AI-driven capstone", "System design mastery", "Job-ready portfolio", "2 internship certificates"] },
        ],
      },
      {
        id: "aiml", icon: "🤖", label: "Artificial Intelligence / Machine Learning", short: "AI/ML",
        years: [
          { title: "AI Foundations", tagline: "Math, Python, statistics — everything before building intelligent systems.",
            semesters: [
              { title: "Semester 1", subjects: ["Python Programming", "Mathematics for AI — Calculus & LA", "Introduction to AI & ML", "Data Analysis Basics", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Probability & Statistics", "Data Structures for ML", "Supervised Learning Fundamentals", "Data Visualisation & EDA", "Git & Dev Tools"] },
            ], outcomes: ["Python fluency", "EDA skills", "First ML models", "Statistical thinking"] },
          { title: "Building ML Systems", tagline: "Classical ML, deep learning, NLP, and your first deployed model.",
            semesters: [
              { title: "Semester 3", subjects: ["Classical Machine Learning", "Databases for Data Science", "Deep Learning Fundamentals", "Natural Language Processing I", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Computer Vision", "MLOps & Model Deployment", "Reinforcement Learning Basics", "Cloud for AI/ML (AWS SageMaker)", "Mini Project: ML Pipeline"] },
            ], outcomes: ["Deployed ML model", "NLP pipeline", "Computer vision app", "Cloud-hosted project"] },
          { title: "Advanced AI", tagline: "LLMs, GenAI, scalable systems, and applied research.",
            semesters: [
              { title: "Semester 5", subjects: ["Large Language Models", "Generative AI & Diffusion Models", "AI Ethics & Governance", "Scalable ML Systems", "Research Methodology"] },
              { title: "Semester 6", subjects: ["Advanced Deep Learning", "Graph Neural Networks", "AI Product Development", "Elective I", "Major Project I"] },
            ], outcomes: ["LLM fine-tuning", "GenAI application", "Research paper", "AI product MVP"] },
          { title: "Capstone & Placement", tagline: "Full AI pipeline project, second internship, and career launch.",
            semesters: [
              { title: "Semester 7", subjects: ["AI System Design", "Advanced NLP", "Elective II", "Industry Internship II", "Placement Preparation"] },
              { title: "Semester 8", subjects: ["Capstone: AI Product", "Startup & Entrepreneurship", "Technical Seminar", "Open Source Contribution", "Exit Assessment"] },
            ], outcomes: ["Production AI system", "2 internship certificates", "Strong GitHub portfolio", "Job-ready skills"] },
        ],
      },
      {
        id: "ds", icon: "📊", label: "AI & Data Science", short: "Data Science",
        years: [
          { title: "Data Foundations", tagline: "Statistics, Python, SQL, and the complete data analyst toolkit.",
            semesters: [
              { title: "Semester 1", subjects: ["Python for Data Science", "Statistics & Probability", "Mathematics for DS", "SQL & Relational Databases", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Wrangling & Cleaning", "Exploratory Data Analysis", "Data Visualisation (Matplotlib, Tableau)", "NoSQL Databases", "Version Control"] },
            ], outcomes: ["Python & SQL", "EDA mastery", "Visualisation dashboards", "Clean pipelines"] },
          { title: "Machine Learning", tagline: "Predictive modelling, feature engineering, and your first data product.",
            semesters: [
              { title: "Semester 3", subjects: ["Supervised & Unsupervised Learning", "Feature Engineering & Selection", "Time Series Analysis", "BI Tools (Power BI)", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Deep Learning for Data Science", "Big Data with Spark & Hadoop", "Cloud Data Platforms (GCP BigQuery)", "A/B Testing & Experimentation", "Mini Project: Predictive Model"] },
            ], outcomes: ["End-to-end ML pipeline", "Big data tools", "Cloud data warehouse", "Published project"] },
          { title: "Advanced Analytics", tagline: "NLP for text data, recommender systems, and enterprise-scale analytics.",
            semesters: [
              { title: "Semester 5", subjects: ["Natural Language Processing", "Recommender Systems", "MLOps & Data Pipelines", "Data Ethics & Governance", "Applied Research Project"] },
              { title: "Semester 6", subjects: ["Generative AI for Data Scientists", "Graph Data Analysis", "Real-Time Analytics", "Elective I", "Major Project I"] },
            ], outcomes: ["NLP pipeline", "Recommendation engine", "Real-time dashboard", "Research paper"] },
          { title: "Industry Capstone", tagline: "Complete data product, second internship, and placement readiness.",
            semesters: [
              { title: "Semester 7", subjects: ["Data Product Strategy", "Advanced Deep Learning", "Elective II", "Industry Internship II", "Placement Preparation"] },
              { title: "Semester 8", subjects: ["Capstone: Data Product", "Entrepreneurship", "Technical Seminar", "Open Source Contribution", "Exit Assessment"] },
            ], outcomes: ["Full data product shipped", "2 internship certificates", "Data analyst/engineer ready"] },
        ],
      },
      {
        id: "it", icon: "🌐", label: "Information Technology (IT)", short: "IT",
        years: [
          { title: "IT Essentials", tagline: "Networking, security basics, programming, and system administration.",
            semesters: [
              { title: "Semester 1", subjects: ["Programming in C", "Computer Networks I", "Mathematics I", "Digital Electronics", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Structures", "Computer Networks II", "Web Programming (HTML/CSS/JS)", "Database Management", "Linux & OS Basics"] },
            ], outcomes: ["Networking basics", "Web programming", "Linux admin", "DBMS fundamentals"] },
          { title: "Systems & Security", tagline: "Cybersecurity, cloud infrastructure, DevOps, and enterprise IT.",
            semesters: [
              { title: "Semester 3", subjects: ["Cybersecurity Fundamentals", "Cloud Infrastructure (AWS)", "DevOps & Automation", "Software Engineering", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Network Security & Ethical Hacking", "Virtualisation & Containers (Docker)", "IT Project Management", "Mini Project I", "Shell Scripting"] },
            ], outcomes: ["Security cert prep", "AWS fundamentals", "Docker & Kubernetes", "IT project delivery"] },
          { title: "Advanced IT", tagline: "Enterprise architecture, IoT, advanced security, and AI integration.",
            semesters: [
              { title: "Semester 5", subjects: ["Enterprise Architecture", "IoT & Embedded Systems", "AI for IT Operations (AIOps)", "Advanced Cloud (Azure/GCP)", "Research Project"] },
              { title: "Semester 6", subjects: ["Blockchain Basics", "Advanced Cybersecurity", "IT Strategy & Governance", "Elective I", "Major Project I"] },
            ], outcomes: ["Multi-cloud skills", "IoT prototype", "Security audit", "ITIL fundamentals"] },
          { title: "Capstone", tagline: "End-to-end IT solution, second internship, and job-ready certifications.",
            semesters: [
              { title: "Semester 7", subjects: ["System Design for IT", "Cloud-Native Development", "Elective II", "Industry Internship II", "Placement Preparation"] },
              { title: "Semester 8", subjects: ["Capstone: IT System", "Entrepreneurship", "Technical Seminar", "Certification Prep", "Exit Assessment"] },
            ], outcomes: ["IT infrastructure project", "AWS/Azure certified", "2 internships"] },
        ],
      },
      {
        id: "bigdata", icon: "📡", label: "CSE — Big Data Analytics", short: "Big Data",
        years: [
          { title: "Data Foundations", tagline: "Python, SQL, statistics, and intro to large-scale data systems.",
            semesters: [
              { title: "Semester 1", subjects: ["Python Programming", "Mathematics & Statistics", "Introduction to Big Data", "SQL & Relational Databases", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Structures & Algorithms", "NoSQL Databases (MongoDB, Cassandra)", "Linux & Shell Scripting", "Cloud Computing Basics", "Data Wrangling"] },
            ], outcomes: ["Python & SQL", "NoSQL proficiency", "Linux admin", "Cloud orientation"] },
          { title: "Big Data Ecosystem", tagline: "Hadoop, Spark, Kafka, and enterprise data pipeline architecture.",
            semesters: [
              { title: "Semester 3", subjects: ["Hadoop & HDFS", "Apache Spark (PySpark)", "Apache Kafka for Streaming", "Data Warehousing (Snowflake/Redshift)", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Data Pipeline Engineering (Airflow)", "ML on Big Data", "BI Tools (Power BI, Tableau)", "Cloud Data Platforms (GCP BigQuery)", "Mini Project: Data Pipeline"] },
            ], outcomes: ["Spark pipeline", "Kafka streaming app", "Cloud data warehouse", "BI dashboard"] },
          { title: "Advanced Analytics", tagline: "Real-time analytics, ML at scale, and data product engineering.",
            semesters: [
              { title: "Semester 5", subjects: ["Real-Time Analytics", "MLOps for Big Data", "Data Governance & Security", "Graph Analytics", "Research Project"] },
              { title: "Semester 6", subjects: ["Advanced Spark & Delta Lake", "Lakehouse Architecture", "AI/ML Integration", "Elective I", "Major Project I"] },
            ], outcomes: ["Real-time dashboard", "MLOps pipeline", "Lakehouse architecture"] },
          { title: "Capstone", tagline: "Enterprise-scale data platform, second internship, and placement.",
            semesters: [
              { title: "Semester 7", subjects: ["Data Platform Architecture", "Advanced Cloud Engineering", "Elective II", "Industry Internship II", "Placement Prep"] },
              { title: "Semester 8", subjects: ["Capstone: Enterprise Data Platform", "Entrepreneurship", "Technical Seminar", "Certification Prep", "Exit Assessment"] },
            ], outcomes: ["Enterprise data platform", "Lakehouse on cloud", "2 internships"] },
        ],
      },
      {
        id: "cse-ai", icon: "🧩", label: "CSE — Artificial Intelligence", short: "CSE-AI",
        years: [
          { title: "CS & AI Foundations", tagline: "Core computer science combined with AI theory from semester one.",
            semesters: [
              { title: "Semester 1", subjects: ["Programming (C & Python)", "Mathematics for AI", "Introduction to Artificial Intelligence", "Digital Logic & Computer Architecture", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Structures & Algorithms", "Discrete Mathematics", "OOP & Design Patterns", "AI Search & Problem Solving", "Database Systems"] },
            ], outcomes: ["Dual CS + AI foundation", "Search algorithms", "OOP proficiency", "Early AI exposure"] },
          { title: "Core AI Engineering", tagline: "OS, networks, ML, and your first AI applications.",
            semesters: [
              { title: "Semester 3", subjects: ["Operating Systems", "Computer Networks", "Machine Learning I", "Knowledge Representation & Reasoning", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Deep Learning", "Computer Vision", "Software Engineering", "Web Dev for AI Apps", "Mini Project: AI Application"] },
            ], outcomes: ["ML model deployment", "Computer vision app", "AI-powered web app", "Internship certificate"] },
          { title: "Advanced AI Systems", tagline: "NLP, GenAI, distributed systems, and AI governance.",
            semesters: [
              { title: "Semester 5", subjects: ["Natural Language Processing", "Generative AI", "Distributed Systems", "AI Safety & Ethics", "Applied Research Project"] },
              { title: "Semester 6", subjects: ["Multi-Agent Systems", "Robotics & AI", "Cloud AI Platforms", "Elective I", "Major Project I"] },
            ], outcomes: ["Multi-agent system", "Robotics prototype", "Cloud AI pipeline", "Research paper"] },
          { title: "Capstone & Industry", tagline: "Production AI, second internship, and placement-ready portfolio.",
            semesters: [
              { title: "Semester 7", subjects: ["AI System Design at Scale", "Advanced Generative AI", "Elective II", "Industry Internship II", "Placement Prep"] },
              { title: "Semester 8", subjects: ["Capstone: Production AI System", "Startup & Innovation", "Open Source Contribution", "Technical Seminar", "Exit Assessment"] },
            ], outcomes: ["Production AI system", "Scaled architecture", "2 internships", "Job-ready portfolio"] },
        ],
      },
      {
        id: "cse-aiml", icon: "⚡", label: "CSE — AI / ML", short: "CSE-AI/ML",
        years: [
          { title: "CS + ML Foundations", tagline: "Solid CS base alongside ML theory and Python from day one.",
            semesters: [
              { title: "Semester 1", subjects: ["Python & C Programming", "Linear Algebra & Calculus", "Intro to ML", "Computer Architecture", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Structures & Algorithms", "Statistics & Probability", "Supervised Learning", "OOP & Design Patterns", "Version Control"] },
            ], outcomes: ["Python & C fluency", "First ML models", "Statistical foundations", "Algorithm design"] },
          { title: "Applied ML", tagline: "Deep learning, NLP, computer vision, and real deployment.",
            semesters: [
              { title: "Semester 3", subjects: ["Deep Learning & Neural Networks", "Computer Vision", "Natural Language Processing", "Database Systems", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["MLOps & Model Serving", "Reinforcement Learning", "Cloud ML (AWS SageMaker)", "System Design Basics", "Mini Project: Deployed ML App"] },
            ], outcomes: ["Deployed DL model", "NLP pipeline", "MLOps workflow", "Cloud ML infra"] },
          { title: "Advanced ML Engineering", tagline: "LLMs, scalable systems, AI products, and research.",
            semesters: [
              { title: "Semester 5", subjects: ["Large Language Models & Fine-tuning", "Scalable ML Systems", "AI Product Management", "Distributed Computing", "Research Project"] },
              { title: "Semester 6", subjects: ["Generative AI (Diffusion, GANs)", "Edge AI & Embedded ML", "AI Ethics & Governance", "Elective I", "Major Project I"] },
            ], outcomes: ["Fine-tuned LLM", "Edge AI prototype", "AI product MVP", "Research paper"] },
          { title: "Capstone & Placement", tagline: "Full production ML system, second internship, career launch.",
            semesters: [
              { title: "Semester 7", subjects: ["Advanced System Design for ML", "Autonomous AI Agents", "Elective II", "Industry Internship II", "Placement Prep"] },
              { title: "Semester 8", subjects: ["Capstone: End-to-End AI Product", "Entrepreneurship & Venture Building", "Open Source Contribution", "Technical Seminar", "Exit Assessment"] },
            ], outcomes: ["End-to-end AI product", "Autonomous agent demo", "2 internships", "ML engineer ready"] },
        ],
      },
      {
        id: "ce", icon: "⚙️", label: "Computer Engineering (CE)", short: "Comp. Engg.",
        years: [
          { title: "Engineering Foundations", tagline: "Electronics, digital systems, C programming, and computer architecture.",
            semesters: [
              { title: "Semester 1", subjects: ["Programming in C", "Engineering Mathematics I", "Basic Electronics", "Digital Logic Design", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Data Structures", "Microprocessors & Microcontrollers", "Computer Organisation & Architecture", "Engineering Mathematics II", "Circuit Theory"] },
            ], outcomes: ["C programming", "Microcontroller basics", "Digital circuit design", "Computer architecture"] },
          { title: "Systems Engineering", tagline: "Embedded systems, OS, networks, and hardware-software interface.",
            semesters: [
              { title: "Semester 3", subjects: ["Embedded Systems & RTOS", "Operating Systems", "Computer Networks", "VLSI Design Basics", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["IoT Architecture & Protocols", "Interfacing & Peripheral Devices", "Software Engineering", "Assembly Language", "Mini Project: Embedded System"] },
            ], outcomes: ["Embedded system prototype", "RTOS programming", "IoT device", "Internship certificate"] },
          { title: "Advanced Computer Engineering", tagline: "FPGAs, edge AI, robotics, and advanced networking.",
            semesters: [
              { title: "Semester 5", subjects: ["FPGA Programming (VHDL/Verilog)", "Edge AI & TinyML", "Robotics & Automation", "Advanced Networking", "Research Project"] },
              { title: "Semester 6", subjects: ["Autonomous Systems", "Hardware Security", "Cloud-IoT Integration", "Elective I", "Major Project I"] },
            ], outcomes: ["FPGA design", "TinyML prototype", "Robotics demo", "Hardware security audit"] },
          { title: "Capstone & Industry", tagline: "Full hardware-software system, second internship, and placement.",
            semesters: [
              { title: "Semester 7", subjects: ["System-on-Chip Design", "Advanced Embedded AI", "Elective II", "Industry Internship II", "Placement Preparation"] },
              { title: "Semester 8", subjects: ["Capstone: Hardware-Software System", "Entrepreneurship & Innovation", "Technical Seminar", "Certification Prep", "Exit Assessment"] },
            ], outcomes: ["SoC design project", "Embedded AI system", "2 internships", "Hardware engineer ready"] },
        ],
      },
    ],
  },

  /* ═══════════════════════════════════════
     BCA — 3 Years, 3 Specializations
  ═══════════════════════════════════════ */
  bca: {
    label: "BCA", duration: "3 Years", yearCount: 3,
    specs: [
      {
        id: "bca-fs", icon: "🖥️", label: "Full Stack Development", short: "Full Stack",
        years: [
          { title: "Programming Basics", tagline: "Core programming, web fundamentals, and your first interactive websites.",
            semesters: [
              { title: "Semester 1", subjects: ["C Programming", "HTML & CSS Fundamentals", "Mathematics for Computing", "Digital Logic", "Communication Skills"] },
              { title: "Semester 2", subjects: ["JavaScript & DOM", "OOP with Java", "Database Basics (MySQL)", "Version Control (Git)", "Web Design Project"] },
            ], outcomes: ["HTML/CSS/JS", "OOP design", "Git workflow", "First web project"] },
          { title: "Frontend & Backend", tagline: "React, Node.js, REST APIs, and full-stack application architecture.",
            semesters: [
              { title: "Semester 3", subjects: ["React.js (Hooks & Context)", "Node.js & Express.js", "REST API Design", "MongoDB & Mongoose", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Advanced React (Redux)", "System Design Basics", "Cloud Deployment (AWS)", "Testing & QA (Jest)", "Mini Project: Full Stack App"] },
            ], outcomes: ["MERN stack project", "Deployed web app", "REST API design", "Cloud deployment"] },
          { title: "Advanced Development", tagline: "Performance, DevOps, mobile apps, and production-grade code.",
            semesters: [
              { title: "Semester 5", subjects: ["React Native / Flutter", "GraphQL & WebSockets", "CI/CD & DevOps", "TypeScript", "Industry Internship II"] },
              { title: "Semester 6", subjects: ["Microservices", "AI Integration (OpenAI APIs)", "Performance Optimisation", "Capstone: Full Product", "Placement Preparation"] },
            ], outcomes: ["Mobile app on store", "AI-powered web app", "Microservices system", "2 internships"] },
        ],
      },
      {
        id: "bca-cloud", icon: "☁️", label: "Cloud & DevOps", short: "Cloud",
        years: [
          { title: "Foundations", tagline: "Linux, networking, Python scripting, and first steps into cloud.",
            semesters: [
              { title: "Semester 1", subjects: ["Linux Fundamentals & Shell Scripting", "Python Scripting", "Networking Basics (TCP/IP)", "Mathematics for Computing", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Cloud Concepts (AWS/Azure)", "Bash Automation", "Version Control (Git)", "Virtualisation Fundamentals", "Cloud Intro Project"] },
            ], outcomes: ["Linux admin", "Python scripting", "Networking knowledge", "Cloud account setup"] },
          { title: "Cloud Engineering", tagline: "AWS/Azure services, containerisation, and infrastructure as code.",
            semesters: [
              { title: "Semester 3", subjects: ["AWS Core Services (EC2, S3, RDS, Lambda)", "Docker & Kubernetes", "Terraform (IaC)", "Monitoring & Logging (Grafana, Prometheus)", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Azure DevOps & Pipelines", "CI/CD with GitHub Actions", "Cloud Security Best Practices", "Database as a Service", "Mini Project: Cloud-Native App"] },
            ], outcomes: ["Kubernetes cluster", "CI/CD pipeline", "Cloud-native app", "Terraform stack"] },
          { title: "Advanced DevOps", tagline: "SRE practices, multi-cloud, and cost optimisation.",
            semesters: [
              { title: "Semester 5", subjects: ["Site Reliability Engineering (SRE)", "Multi-Cloud Strategy", "Serverless Architecture", "FinOps & Cost Optimisation", "Industry Internship II"] },
              { title: "Semester 6", subjects: ["AI/ML on Cloud (SageMaker)", "Data Engineering Basics", "Capstone: Cloud Architecture", "Certification Prep", "Placement Preparation"] },
            ], outcomes: ["AWS/Azure certified", "Multi-cloud architecture", "SRE practices", "2 internships"] },
        ],
      },
      {
        id: "bca-mobile", icon: "📱", label: "Mobile Development", short: "Mobile",
        years: [
          { title: "Programming Basics", tagline: "Core programming, UI/UX thinking, and fundamentals of mobile platforms.",
            semesters: [
              { title: "Semester 1", subjects: ["Programming Fundamentals (Java)", "UI/UX Design Basics (Figma)", "Mathematics for Computing", "Digital Literacy", "Communication Skills"] },
              { title: "Semester 2", subjects: ["Kotlin for Android", "Android Studio & SDK", "SQLite & Room Database", "Version Control", "First Android App"] },
            ], outcomes: ["First Android app", "Figma prototype", "OOP in Kotlin", "Git workflow"] },
          { title: "Cross-Platform Apps", tagline: "Flutter & React Native — build once, deploy to iOS and Android.",
            semesters: [
              { title: "Semester 3", subjects: ["Flutter & Dart", "React Native Basics", "REST API Integration", "Firebase (Auth, Firestore, Storage)", "Industry Internship I"] },
              { title: "Semester 4", subjects: ["Advanced Flutter (State Management)", "App Performance Optimisation", "App Store & Play Store Deployment", "Payment Integration", "Mini Project: Published App"] },
            ], outcomes: ["Published Flutter app", "Firebase backend", "iOS & Android deployed", "Payments integrated"] },
          { title: "Advanced Mobile & AI", tagline: "On-device AI, AR/VR, monetisation, and production-quality apps.",
            semesters: [
              { title: "Semester 5", subjects: ["On-device AI (TensorFlow Lite)", "Augmented Reality (ARKit/ARCore)", "App Monetisation Strategies", "Advanced State Management", "Industry Internship II"] },
              { title: "Semester 6", subjects: ["App Security & Code Obfuscation", "Analytics & A/B Testing", "Capstone: Mobile AI Product", "Startup Essentials", "Placement Preparation"] },
            ], outcomes: ["AI-powered mobile app", "100+ real users", "Cross-platform portfolio", "2 internships"] },
        ],
      },
    ],
  },

  /* ═══════════════════════════════════════
     EMBA — 1 Year (2 sems), 2 Tracks
  ═══════════════════════════════════════ */
  emba: {
    label: "Executive MBA", duration: "1 Year", yearCount: 2,
    specs: [
      {
        id: "emba-tech", icon: "🚀", label: "Technology Leadership", short: "Tech Leadership",
        years: [
          { title: "Business & Tech Foundations", tagline: "Strategy, financial literacy, and how technology disrupts and creates markets.",
            semesters: [
              { title: "Module 1 — Strategy", subjects: ["Business Strategy & Competitive Analysis", "Financial Accounting & Management", "Technology Landscape 2025+", "Data-Driven Decision Making", "Leadership & Executive Communication"] },
              { title: "Module 2 — Digital", subjects: ["Digital Transformation Strategy", "Product Management Essentials", "Economics for Tech Managers", "AI & Automation for Business", "Industry Live Project I"] },
            ], outcomes: ["Business case analysis", "Product roadmap", "Tech strategy document", "First industry project"] },
          { title: "Leadership & Execution", tagline: "Leading engineering teams, scaling products, and navigating venture ecosystems.",
            semesters: [
              { title: "Module 3 — Execution", subjects: ["Engineering Team Leadership", "Agile, OKRs & Execution Frameworks", "Fundraising & Venture Capital", "Go-to-Market for Tech Products", "Industry Internship"] },
              { title: "Module 4 — Scale", subjects: ["Scaling Startups & Platforms", "Platform & Ecosystem Strategy", "AI Ethics, Policy & Regulation", "International Business", "Capstone: Business Plan"] },
            ], outcomes: ["Investor-ready pitch deck", "Full business plan", "Leadership framework", "VC network access"] },
        ],
      },
      {
        id: "emba-ai", icon: "🧠", label: "AI for Business", short: "AI for Business",
        years: [
          { title: "AI Business Fundamentals", tagline: "Non-technical deep dive — what AI can do, where it creates value, how to lead it.",
            semesters: [
              { title: "Module 1 — AI Literacy", subjects: ["AI Literacy for Business Leaders", "Data Strategy & Governance", "AI Use Cases by Industry", "Cost-Benefit of AI Projects", "Communication & Stakeholder Management"] },
              { title: "Module 2 — AI Tooling", subjects: ["Building AI Teams & Hiring", "Prompt Engineering & LLM Tools", "AI Ethics & Risk Management", "AI Product Management", "Industry Live Project I"] },
            ], outcomes: ["AI strategy document", "LLM tooling skills", "AI project business case", "Stakeholder presentation"] },
          { title: "AI Strategy & Scale", tagline: "Deploying AI at enterprise scale, measuring impact, and leading transformation.",
            semesters: [
              { title: "Module 3 — Deployment", subjects: ["AI Roadmap for Enterprises", "Change Management for AI Adoption", "AI in Finance, Marketing & HR", "Competitive Strategy with AI", "Industry Internship"] },
              { title: "Module 4 — Governance", subjects: ["AI Governance & Policy Frameworks", "Building an AI-First Culture", "Global AI Regulations (EU AI Act, India)", "Capstone: AI Transformation Plan", "Executive Networking"] },
            ], outcomes: ["Enterprise AI roadmap", "AI transformation case study", "C-suite presentation skills", "Executive network"] },
        ],
      },
    ],
  },
};
