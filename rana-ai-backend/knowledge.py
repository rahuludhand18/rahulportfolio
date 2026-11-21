KNOWLEDGE_CHUNKS = [
    {
        "id": "bio",
        "topic": "About Rahul",
        "scroll_target": "about",
        "followups": ["What is his tech stack?", "Show me his top projects"],
        "text": (
            "Rahul R Udhand is an Artificial Intelligence and Backend Developer with hands-on "
            "experience in Python application development, backend engineering, and data processing. "
            "He specializes in Generative AI and Prompt Engineering, building intelligent systems "
            "using LangChain, Retrieval-Augmented Generation (RAG) pipelines, ChromaDB, and "
            "transformer-based embeddings. With a strong foundation in SQL, microservices, and "
            "semantic search, his focus is on engineering scalable, production-ready AI and backend "
            "systems that solve real-world problems. His engineering philosophy: 'Shadow-Grade Architecture. "
            "Arc-Powered Machine Intelligence.' He holds a Bachelor of Engineering (B.E.) in "
            "Information Science (2026) from Atria Institute of Technology."
        ),
    },
    {
        "id": "tech_stack",
        "topic": "Tech Stack",
        "scroll_target": "tech",
        "followups": ["What Generative AI tools does he use?", "Tell me about his backend experience"],
        "text": (
            "Rahul's technical skills strictly encompass: "
            "Programming Languages: Python, SQL. "
            "Backend: Django, Next.js, Streamlit. "
            "Databases: PostgreSQL, ChromaDB. "
            "Version Control & Containers: GitHub, Docker. "
            "Dev Tools: Claude Code, Cursor, Codex, GitHub Copilot."
        ),
    },
    {
        "id": "ai_ml_stack",
        "topic": "Generative AI & ML",
        "scroll_target": "tech",
        "followups": ["Tell me about CognifyAI", "Can I download his resume?"],
        "text": (
            "Rahul specializes in Generative AI, Natural Language Processing (NLP), and RAG systems. "
            "His toolkit includes LangChain, Retrieval-Augmented Generation (RAG) pipelines, "
            "ChromaDB, dense vector embeddings (SentenceTransformers MiniLM), "
            "Prompt Engineering, and LLM Integration."
        ),
    },
    {
        "id": "experience_skyllx",
        "topic": "Work Experience — Skyllx Technologies",
        "scroll_target": "experience",
        "followups": ["Tell me about Cology Labs", "What is his college?", "What are his certifications?"],
        "text": (
            "Rahul serves as a Backend Developer Intern at Skyllx Technologies (Jan 2026 – Aug 2026, Bangalore) "
            "working on Cology Labs — a 3D Pharmaceutical Simulation Platform. He engineers modular RESTful APIs "
            "using Python and Django to power core backend workflows, designs and maintains normalized PostgreSQL "
            "database schemas with optimized ORM queries, and provisions Cloudflare Tunnels and ngrok for secure developer testing."
        ),
    },
    {
        "id": "education_atria",
        "topic": "Education & College",
        "scroll_target": "experience",
        "followups": ["What certifications does he have?", "What is his work experience?"],
        "text": (
            "Rahul's college is Atria Institute of Technology, Bangalore. "
            "He is completing his Bachelor of Engineering (B.E.) in Information Science & Engineering (Dec 2022 – May 2026), "
            "with strong foundations in Machine Learning, Distributed Systems, Object-Oriented Programming (OOP), and Algorithms."
        ),
    },
    {
        "id": "certifications",
        "topic": "Certifications",
        "scroll_target": "experience",
        "followups": ["What is his college?", "What is his work experience?"],
        "text": (
            "Rahul holds four verified certifications: "
            "1) TNS India Foundation: Artificial Intelligence and Machine Learning (Certificate ID: T120100119, May 2025 – Sep 2025). "
            "2) Infosys Springboard: Introduction to Artificial Intelligence (Dec 14, 2024). "
            "3) IIT Bombay Spoken Tutorial & EduPyramids: PHP and MySQL Training & Examination with 75% score and 4 academic credits at Atria Institute of Technology. "
            "4) BlueBuzz & Co.: Basics of Python Workshop (ISO 9001 Certified, Aug 2023)."
        ),
    },
    {
        "id": "project_cology",
        "topic": "Cology Labs (3D Pharma Simulation)",
        "scroll_target": "projects",
        "followups": ["Tell me about CognifyAI", "Tell me about Estate Flow"],
        "text": (
            "Cology Labs (https://cologylabs.com/): Live 3D pharmaceutical simulation platform where Rahul engineers "
            "backend APIs, normalized PostgreSQL schemas, and staging workflows using Python, Django, Cloudflare Tunnels, and Docker."
        ),
    },
    {
        "id": "project_cognify",
        "topic": "CognifyAI (AskYourBook)",
        "scroll_target": "projects",
        "followups": ["Tell me about Estate Flow", "Tell me about Adaptive Learning"],
        "text": (
            "CognifyAI (AskYourBook) [GitHub: https://github.com/rahuludhand18/askyourbook]: An AI-powered PDF document "
            "summarization and contextual Q&A RAG web application built with Python, Streamlit, LangChain, ChromaDB, and SentenceTransformers."
        ),
    },
    {
        "id": "project_estateflow",
        "topic": "Estate Flow",
        "scroll_target": "projects",
        "followups": ["Tell me about Cology Labs", "Tell me about Morse Code Auth"],
        "text": (
            "Estate Flow [GitHub: https://github.com/rahuludhand18/estate-flow-backend]: A multi-tenant property management SaaS "
            "backend engineered with Django microservices, PostgreSQL, RESTful APIs, Role-Based Access Control (RBAC), and Docker Compose."
        ),
    },
    {
        "id": "project_morsecode",
        "topic": "Morse Code Authentication System",
        "scroll_target": "projects",
        "followups": ["Tell me about Adaptive Learning", "Show me his top projects"],
        "text": (
            "Morse Code Authentication System [GitHub: https://github.com/rahuludhand18/Morse-Code-Bank-Authentication]: A contactless "
            "multi-factor authentication (MFA) system combining facial recognition, eye-blink Morse code decoding, and OTP via Python, OpenCV, and Dlib."
        ),
    },
    {
        "id": "project_adaptive_learning",
        "topic": "AI Adaptive Learning Management System",
        "scroll_target": "projects",
        "followups": ["Tell me about CognifyAI", "What is his tech stack?"],
        "text": (
            "AI Adaptive Learning Management System [GitHub: https://github.com/rahuludhand18/AI-Adaptive-learning]: "
            "An intelligent adaptive curriculum and student evaluation engine utilizing predictive machine learning models, FastAPI, and PostgreSQL."
        ),
    },
    {
        "id": "project_other",
        "topic": "Additional Projects",
        "scroll_target": "projects",
        "followups": ["Tell me about Bat Code Labs", "How can I contact Rahul?"],
        "text": (
            "Other notable work includes a Contactless Morse Code Multi-Factor Authentication "
            "System (Python, OpenCV, Dlib facial recognition + eye-blink Morse decoding + OTP), "
            "an automated English-to-Kannada dictionary pipeline (Python, Pandas, Gemini API "
            "with multi-key rotation processing 21,000+ words), and Bat Code Labs—a student "
            "engineering project and debugging service."
        ),
    },
    {
        "id": "contact",
        "topic": "Contact & Hiring",
        "scroll_target": "contact",
        "followups": ["Who is Rahul?", "Can I download his resume?"],
        "text": (
            "Rahul is open to Backend, Full-Stack, and Applied AI/ML Software Engineering "
            "roles in Bengaluru or remote. You can reach him directly via: "
            "Email: rahulrudhand2003@gmail.com | Phone: +91 8748892197 | "
            "LinkedIn: https://www.linkedin.com/in/rahul-r-udhand-7342b9264/ | "
            "GitHub: https://github.com/rahuludhand18."
        ),
    },
    {
        "id": "resume",
        "topic": "Resume & Credentials",
        "scroll_target": "contact",
        "followups": ["Tech Stack & Skills", "Featured Projects & AI Work", "Contact & Hiring"],
        "text": (
            "Rahul's official resume is available for download here: [Download Resume (PDF)](/Rahul_R_Udhand_Resume.pdf). "
            "It outlines his experience as a Backend Developer Intern at Skyllx Technologies, "
            "AI/ML projects including CognifyAI and Estate Flow, and technical skills in Python, "
            "LangChain, RAG pipelines, ChromaDB, PostgreSQL, and Docker."
        ),
    },
]
