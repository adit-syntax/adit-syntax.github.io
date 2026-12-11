const projects = [
  {
    "name": "RailFlow",
    "category": "Backend",
    "description": "Distributed railway booking and inventory engine. Kafka coordinates booking and payment workflows, while Redis and optimistic concurrency control protect seat inventory.",
    "stack": "Node.js · PostgreSQL · Kafka · Redis · Elasticsearch",
    "status": "In progress"
  },
  {
    "name": "ResolvAI",
    "category": "AI",
    "description": "Incident orchestration and helpdesk with semantic outage deduplication, SLA workers and real-time ticket updates.",
    "stack": "FastAPI · PostgreSQL · Redis · WebSockets",
    "repo": "https://github.com/adit-syntax/ResolvAI",
    "demo": "https://ai-ticketing-frontend-rmla.onrender.com"
  },
  {
    "name": "InterQ",
    "category": "AI",
    "description": "Tailors interview questions and study roadmaps to a job description and résumé, with PDF and DOCX parsing and ATS-friendly exports.",
    "stack": "React · Node.js · MongoDB · Gemini",
    "repo": "https://github.com/adit-syntax/InterQ",
    "demo": "https://inter-q.vercel.app"
  },
  {
    "name": "Heuristiq",
    "category": "Developer tools",
    "description": "Offline-first engineering workspace with DSA sheets, a code runner, algorithm visualizers, and a whiteboard.",
    "stack": "React · Vite · Firebase · Monaco",
    "repo": "https://github.com/adit-syntax/heuristiq",
    "demo": "https://heuristiqp.vercel.app"
  },
  {
    "name": "Vaani",
    "category": "AI",
    "description": "Voice-first email and messaging assistant with hands-free command handling and biometric sign-in.",
    "stack": "React · TypeScript · Firebase · Gemini",
    "repo": "https://github.com/adit-syntax/Vaani",
    "demo": "https://vaani-tau-eight.vercel.app/"
  },
  {
    "name": "Pixora",
    "category": "Full stack",
    "description": "Social platform with live messaging, short-form video, stories, and media uploads.",
    "stack": "React · Express · MongoDB · Socket.io",
    "repo": "https://github.com/adit-syntax/Pixora",
    "demo": "https://pixora-live.vercel.app"
  },
  {
    "name": "Quorum AI",
    "category": "AI",
    "description": "PR review pipeline that combines specialist model reviews and static analysis into one synthesized review.",
    "stack": "LLMs · Static analysis · GitHub webhooks"
  },
  {
    "name": "CodeLens",
    "category": "Developer tools",
    "description": "Offline natural-language code search that opens matching code directly in VS Code.",
    "stack": "Python · FastAPI · TypeScript · Ollama"
  },
  {
    "name": "Athena Eval",
    "category": "Backend",
    "description": "C++17 backend for course management and asynchronous assessment evaluation.",
    "stack": "C++17 · REST",
    "repo": "https://github.com/adit-syntax/athena"
  },
  {
    "name": "Vasati",
    "category": "Full stack",
    "description": "Rental and maintenance workflows for property managers and contractors, including a rent roll and append-only request timelines.",
    "stack": "React · Express · MongoDB",
    "repo": "https://github.com/adit-syntax/busy-assignment",
    "demo": "https://frontend-beta-six-ovp0s1p021.vercel.app"
  },
  {
    "name": "VaultEdge",
    "category": "Full stack",
    "description": "Banking backend and React dashboard with transfers, role-based views, loan workflows, and transaction history.",
    "stack": "Spring Boot · Java · MySQL · React",
    "demo": "https://vault-edge-ui.vercel.app",
    "status": null
  },
  {
    "name": "Peer-to-Peer Wallet",
    "category": "Backend",
    "description": "UPI-style wallet simulator that models transfers, concurrent requests, and transaction failures.",
    "stack": "Java · Spring Boot · MySQL"
  },
  {
    "name": "Health Risk API",
    "category": "AI",
    "description": "Machine learning API and dashboard for exploring modeled diabetes risk from CDC BRFSS survey data.",
    "stack": "Python · Machine learning · Streamlit",
    "demo": "https://health-risk-api.streamlit.app",
    "status": null
  },
  {
    "name": "Agentic RAG",
    "category": "AI",
    "description": "Streamlit chat prototype that combines a LangChain agent, Hugging Face inference, and web search.",
    "stack": "Python · LangChain · Streamlit"
  },
  {
    "name": "AI Document Retrieval",
    "category": "AI",
    "description": "Document extraction and retrieval pipeline built around Docling and IBM Granite.",
    "stack": "Docling · Granite · LangChain · ChromaDB",
    "repo": "https://github.com/adit-syntax/AI-Powered-Document-Retrieval-System-with-Docling-and-Granite"
  },
  {
    "name": "VyuhaAI",
    "category": "AI",
    "description": "Multi-agent workspace coordinating specialized agents with retrieval and vector search.",
    "stack": "LangGraph · React · Node.js · Docker",
    "repo": "https://github.com/adit-syntax/VyuhaAI"
  },
  {
    "name": "X Profile Recruiter Analyzer",
    "category": "AI",
    "description": "Flask hackathon prototype that uses Grok to compare X profile information with a job description.",
    "stack": "Flask · X API · Grok"
  },
  {
    "name": "Screen Time Tracker",
    "category": "Developer tools",
    "description": "Offline terminal utility for app usage, idle detection, and usage summaries.",
    "stack": "Python · JSON"
  },
  {
    "name": "N-Queen Explorer",
    "category": "Algorithms",
    "description": "Interactive N-Queens visualizer for learning constraint solving and backtracking.",
    "stack": "Next.js · TypeScript",
    "repo": "https://github.com/adit-syntax/N-Queen-Explorer",
    "demo": "https://adit-syntax.github.io/N-Queen-Explorer/"
  },
  {
    "name": "Sudoku Solver",
    "category": "Algorithms",
    "description": "Interactive Sudoku board with solving steps and recursion visualization.",
    "stack": "Next.js · React",
    "repo": "https://github.com/adit-syntax/sudoku",
    "demo": "https://adit-syntax.github.io/sudoku/"
  },
  {
    "name": "Maze Backtracking Visualizer",
    "category": "Algorithms",
    "description": "Editable maze for comparing DFS and BFS through animated exploration.",
    "stack": "React · DFS · BFS",
    "repo": "https://github.com/adit-syntax/ratmaze"
  },
  {
    "name": "Tic-Tac-Toe Minimax",
    "category": "Algorithms",
    "description": "Playable minimax tutorial with difficulty levels and a game-tree visualizer.",
    "stack": "React · Minimax · Alpha-beta pruning",
    "repo": "https://github.com/adit-syntax/tic-tac-toe",
    "demo": "https://adit-syntax.github.io/tic-tac-toe/"
  }
];
const credentials = [
  {
    "name": "GATE 2026 \u00b7 Computer Science",
    "issuer": "IIT Guwahati",
    "detail": "AIR 7,514 \u00b7 score 500 \u00b7 result summary",
    "file": "gate-summary.pdf",
    "group": "Merit & exams",
    "thumbnail": "thumbs/gate-summary.webp",
    "preview": "gate-summary-preview.webp"
  },
  {
    "name": "Summer Analytics 2026",
    "issuer": "Consulting & Analytics Club, IIT Guwahati",
    "detail": "Certificate of Merit \u00b7 top quarter",
    "file": "summer-analytics.png",
    "group": "Merit & exams",
    "thumbnail": "thumbs/summer-analytics.webp",
    "preview": "summer-analytics.png"
  },
  {
    "name": "Postgres-Compatible AI Applications",
    "issuer": "GDG Cloud Kochi \u00b7 Code Vipassana",
    "detail": "Outstanding performance \u00b7 Season 13",
    "file": "google-cloud.jpeg",
    "group": "Merit & exams",
    "thumbnail": "thumbs/google-cloud.webp",
    "preview": "google-cloud.jpeg"
  },
  {
    "name": "Kharagpur Data Science Hackathon",
    "issuer": "IIT Kharagpur",
    "detail": "Participation \u00b7 2026",
    "file": "kdsh.jpg",
    "group": "Hackathons & competitions",
    "thumbnail": "thumbs/kdsh.webp",
    "preview": "kdsh.jpg"
  },
  {
    "name": "Adobe University Hackathon",
    "issuer": "Adobe",
    "detail": "Participation \u00b7 2026",
    "file": "adobe.jpg",
    "group": "Hackathons & competitions",
    "thumbnail": "thumbs/adobe.webp",
    "preview": "adobe.jpg"
  },
  {
    "name": "Voice-Based Email & Messaging Assistant",
    "issuer": "Infosys Springboard",
    "detail": "Internship completion \u00b7 2026",
    "file": "infosys.pdf",
    "group": "Internships",
    "thumbnail": "thumbs/infosys.webp",
    "preview": "infosys-preview.webp"
  },
  {
    "name": "AI for Sustainability",
    "issuer": "1M1B \u00b7 AICTE \u00b7 IBM SkillsBuild",
    "detail": "Virtual internship completion \u00b7 2026",
    "file": "ai-sustainability.png",
    "group": "Internships",
    "thumbnail": "thumbs/ai-sustainability.webp",
    "preview": "ai-sustainability.png"
  },
  {
    "name": "VI Internship",
    "issuer": "VOIS for Tech \u00b7 AICTE \u00b7 Edunet",
    "detail": "Virtual internship completion \u00b7 2025",
    "file": "conversational-analytics.pdf",
    "group": "Internships",
    "thumbnail": "thumbs/conversational-analytics.webp",
    "preview": "conversational-analytics-preview.webp"
  },
  {
    "name": "AI and Data Analytics for Green Skills",
    "issuer": "AICTE \u00b7 Shell India \u00b7 Edunet",
    "detail": "Virtual internship completion \u00b7 2025",
    "file": "green-skills.pdf",
    "group": "Internships",
    "thumbnail": "thumbs/green-skills.webp",
    "preview": "green-skills-preview.webp"
  },
  {
    "name": "Emerging Technologies \u00b7 AI and Cloud",
    "issuer": "Edunet Foundation \u00b7 AICTE",
    "detail": "Four-week internship \u00b7 2025",
    "file": "cloud-internship.pdf",
    "group": "Internships",
    "thumbnail": "thumbs/cloud-internship.webp",
    "preview": "cloud-internship-preview.webp"
  },
  {
    "name": "AWS AI Practitioner Challenge",
    "issuer": "Udacity",
    "detail": "Course completion \u00b7 2026",
    "file": "aws-challenge.pdf",
    "group": "AI, data & cloud",
    "thumbnail": "thumbs/aws-challenge.webp",
    "preview": "aws-challenge-preview.webp"
  },
  {
    "name": "GfG 160 \u2013 160 Days of Problem Solving",
    "issuer": "GeeksforGeeks",
    "detail": "22-week course completion",
    "file": "gfg-160.pdf",
    "group": "Programming & development",
    "thumbnail": "thumbs/gfg-160.webp",
    "preview": "gfg-160-preview.webp"
  },
  {
    "name": "Complete Web Development Course",
    "issuer": "Udemy \u00b7 Hitesh Choudhary",
    "detail": "100 hours \u00b7 2026",
    "file": "web-dev.pdf",
    "group": "Programming & development",
    "thumbnail": "thumbs/web-dev.webp",
    "preview": "web-dev-preview.webp"
  },
  {
    "name": "Learn Artificial Intelligence with TensorFlow",
    "issuer": "Infosys Springboard",
    "detail": "Course completion \u00b7 2025",
    "file": "tensorflow.pdf",
    "group": "AI, data & cloud",
    "thumbnail": "thumbs/tensorflow.webp",
    "preview": "tensorflow-preview.webp"
  },
  {
    "name": "IQM Quantum School",
    "issuer": "IQM Academy",
    "detail": "Quantum computing \u00b7 2025",
    "file": "quantum.pdf",
    "group": "Science & civic participation",
    "thumbnail": "thumbs/quantum.webp",
    "preview": "quantum-preview.webp"
  },
  {
    "name": "Fundamentals of Machine Learning with scikit-learn",
    "issuer": "Infosys Springboard",
    "detail": "Course completion \u00b7 2025",
    "group": "AI, data & cloud",
    "file": "scikit.webp",
    "preview": "scikit.webp",
    "thumbnail": "thumbs/scikit.webp"
  },
  {
    "name": "Python GUI Programming Solutions",
    "issuer": "Infosys Springboard",
    "detail": "Course completion \u00b7 2025",
    "group": "Programming & development",
    "file": "gui.webp",
    "preview": "gui.webp",
    "thumbnail": "thumbs/gui.webp"
  },
  {
    "name": "Python Programming \u2013 04",
    "issuer": "Infosys Springboard",
    "detail": "Course completion \u00b7 2025",
    "group": "Programming & development",
    "file": "python04.webp",
    "preview": "python04.webp",
    "thumbnail": "thumbs/python04.webp"
  },
  {
    "name": "Data Science with Python",
    "issuer": "Infosys Springboard",
    "detail": "Course completion \u00b7 2025",
    "group": "AI, data & cloud",
    "file": "data-science-python.webp",
    "preview": "data-science-python.webp",
    "thumbnail": "thumbs/data-science-python.webp"
  },
  {
    "name": "Competitive Programming",
    "issuer": "Coding Blocks \u00b7 AKGEC",
    "detail": "40-hour training program \u00b7 2026",
    "group": "Programming & development",
    "file": "coding-blocks.webp",
    "preview": "coding-blocks.webp",
    "thumbnail": "thumbs/coding-blocks.webp"
  },
  {
    "name": "Build an AI-Powered Document Retrieval System with IBM Granite and Docling",
    "issuer": "IBM SkillsBuild",
    "detail": "Lab completion",
    "group": "AI, data & cloud",
    "file": "ibm-granite.webp",
    "preview": "ibm-granite.webp",
    "thumbnail": "thumbs/ibm-granite.webp"
  },
  {
    "name": "TeXpedition Season 5",
    "issuer": "Tata Elxsi",
    "detail": "Team Helion \u00b7 participation",
    "group": "Hackathons & competitions",
    "file": "techtopia.webp",
    "preview": "techtopia.webp",
    "thumbnail": "thumbs/techtopia.webp"
  },
  {
    "name": "Introduction to Full-Stack Web Development",
    "issuer": "VOIS for Tech",
    "detail": "Course completion \u00b7 2025",
    "group": "Programming & development",
    "file": "vois-web.webp",
    "preview": "vois-web.webp",
    "thumbnail": "thumbs/vois-web.webp"
  },
  {
    "name": "National Financial Literacy Quiz 2025",
    "issuer": "NISM \u00b7 SEBI",
    "detail": "Participation",
    "group": "Hackathons & competitions",
    "file": "nism.webp",
    "preview": "nism.webp",
    "thumbnail": "thumbs/nism.webp"
  },
  {
    "name": "1M1B | AI + Sustainability Virtual Internship",
    "issuer": "IBM SkillsBuild",
    "detail": "Learning plan completion \u00b7 May 2026",
    "group": "AI, data & cloud",
    "file": "ibm-ai-plan.webp",
    "preview": "ibm-ai-plan.webp",
    "thumbnail": "thumbs/ibm-ai-plan.webp"
  },
  {
    "name": "Data Visualization",
    "issuer": "VOIS for Tech",
    "detail": "Course completion \u00b7 2025",
    "group": "AI, data & cloud",
    "file": "vois-data.webp",
    "preview": "vois-data.webp",
    "thumbnail": "thumbs/vois-data.webp"
  },
  {
    "name": "Ease of Living Index 2022",
    "issuer": "Ministry of Housing and Urban Affairs",
    "detail": "Citizen Perception Survey \u00b7 participation",
    "group": "Science & civic participation",
    "file": "eol.webp",
    "preview": "eol.webp",
    "thumbnail": "thumbs/eol.webp"
  },
  {
    "name": "Flipkart GRiD 6.0 Robotics Challenge",
    "issuer": "Flipkart",
    "detail": "Level 1 MCQ test \u00b7 participation",
    "group": "Hackathons & competitions",
    "file": "flipkart.webp",
    "preview": "flipkart.webp",
    "thumbnail": "thumbs/flipkart.webp"
  },
  {
    "name": "Getting Started with Artificial Intelligence",
    "issuer": "IBM SkillsBuild",
    "detail": "Digital credential \u00b7 2025",
    "group": "AI, data & cloud",
    "file": "ibm-ai.webp",
    "preview": "ibm-ai.webp",
    "thumbnail": "thumbs/ibm-ai.webp"
  },
  {
    "name": "Getting Started with Basics of Python",
    "issuer": "VOIS for Tech",
    "detail": "Course completion \u00b7 2025",
    "group": "Programming & development",
    "file": "vois-python.webp",
    "preview": "vois-python.webp",
    "thumbnail": "thumbs/vois-python.webp"
  },
  {
    "name": "Journey to Cloud: Envisioning Your Solution",
    "issuer": "IBM SkillsBuild",
    "detail": "Digital credential \u00b7 2025",
    "group": "AI, data & cloud",
    "file": "ibm-cloud.webp",
    "preview": "ibm-cloud.webp",
    "thumbnail": "thumbs/ibm-cloud.webp"
  },
  {
    "name": "Retrieval Augmented Generation with LangChain",
    "issuer": "IBM SkillsBuild",
    "detail": "Lab completion \u00b7 2025",
    "group": "AI, data & cloud",
    "file": "langchain-rag.webp",
    "preview": "langchain-rag.webp",
    "thumbnail": "thumbs/langchain-rag.webp"
  },
  {
    "name": "Message in a Bottle",
    "issuer": "NASA \u00b7 Europa Clipper",
    "detail": "Mission participation keepsake",
    "group": "Science & civic participation",
    "file": "europa.webp",
    "preview": "europa.webp",
    "thumbnail": "thumbs/europa.webp"
  },
  {
    "name": "Snowflake Discover AI",
    "issuer": "Snowflake",
    "detail": "Attendance \u00b7 July 2026",
    "group": "AI, data & cloud",
    "file": "snowflake.webp",
    "preview": "snowflake.webp",
    "thumbnail": "thumbs/snowflake.webp"
  },
  {
    "name": "TATA Crucible Campus Quiz",
    "issuer": "Tata Group",
    "detail": "Participation \u00b7 2024",
    "group": "Hackathons & competitions",
    "file": "tata-crucible.webp",
    "preview": "tata-crucible.webp",
    "thumbnail": "thumbs/tata-crucible.webp"
  },
  {
    "name": "Tata Imagination Challenge",
    "issuer": "Tata Group",
    "detail": "Student track \u00b7 2024",
    "group": "Hackathons & competitions",
    "file": "tata-imagination.webp",
    "preview": "tata-imagination.webp",
    "thumbnail": "thumbs/tata-imagination.webp"
  },
  {
    "name": "100 Days of Code: A Challenging Complete Python Pro Bootcamp",
    "issuer": "Udemy",
    "detail": "29-hour course completion",
    "group": "Programming & development",
    "file": "python-bootcamp.webp",
    "preview": "python-bootcamp.webp",
    "thumbnail": "thumbs/python-bootcamp.webp"
  },
  {
    "name": "National Space Day Quiz 2026",
    "issuer": "MyGov \u00b7 ISRO",
    "detail": "Participation",
    "group": "Science & civic participation",
    "file": "space-day.webp",
    "preview": "space-day.webp",
    "thumbnail": "thumbs/space-day.webp"
  },
  {
    "name": "From Tokens to Transformers: GenAI x LLM Mastery",
    "issuer": "IIT Guwahati",
    "detail": "Course participation",
    "group": "AI, data & cloud",
    "file": "genai.webp",
    "preview": "genai.webp",
    "thumbnail": "thumbs/genai.webp"
  },
  {
    "name": "Python",
    "issuer": "GUVI",
    "detail": "Certificate of achievement \u00b7 2023",
    "group": "Programming & development",
    "file": "guvi-python.webp",
    "preview": "guvi-python.webp",
    "thumbnail": "thumbs/guvi-python.webp"
  },
  {
    "name": "Reading the Preamble to the Constitution",
    "issuer": "Ministry of Parliamentary Affairs",
    "detail": "Civic participation \u00b7 2023",
    "group": "Science & civic participation",
    "file": "preamble.webp",
    "preview": "preamble.webp",
    "thumbnail": "thumbs/preamble.webp"
  }
];