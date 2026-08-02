const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware to parse incoming data and serve static frontend files
app.use(express.json());
app.use(express.static('public'));

// 1. Projects Data (Database Placeholder)
// 🚀 Main Flagship Projects Dataset
const projects = [
  {
    id: "finaudit",
    title: "FinAudit — Enterprise Compliance Engine",
    tag: "AI & GraphRAG",
    tech: ["Python", "Llama-3.3-70B", "ChromaDB", "NetworkX", "Groq LPU", "Streamlit"],
    summary: "Audits legal contracts against regulatory frameworks (RBI, GDPR, HIPAA) using a decoupled Two-Agent LLM pipeline and GraphRAG to eliminate hallucinations.",
    architecture: "Contract Upload -> ChromaDB + NetworkX GraphRAG -> Two-Agent LLM (Extractor & Judge) -> Evidence-Backed Risk Report",
    highlights: [
      "Decoupled Two-Agent architecture (Agent 1 Extractor, Agent 2 Strict Judge)",
      "GraphRAG tracking complex 'who-does-what' entity dependencies",
      "Dynamic intent routing to Llama 3 models on Groq LPUs",
      "Auditable PDF reports with confidence scores and evidence trails"
    ],
    githubUrl: "https://github.com/yasmeenm9/complisense",
    liveUrl: "https://finaudit-aj9scmhuwmu8jpoukw4glg.streamlit.app/",
    screenshots: [],
    codeSnippet: `# Two-Agent Verification Pipeline Snippet
def audit_contract_clause(clause_text, regulatory_rule):
    # Agent 1: Fast Extractor isolates facts without judgment
    extracted_facts = agent_extractor.run(clause_text)
    
    # Agent 2: Strict Judge evaluates compliance against rule
    verdict = agent_judge.evaluate(facts=extracted_facts, rule=regulatory_rule)
    return verdict`
  },
  {
    id: "keykeeper",
    title: "KeyKeeper — Secure Password Manager",
    tag: "Web Security",
    tech: ["Python", "Flask", "SQLAlchemy", "Flask-Bcrypt", "SQLite", "Render"],
    summary: "Full-stack web application for credential management featuring Bcrypt hashing, session-based authentication, and structured vault schemas.",
    architecture: "User Authentication -> Flask Routes & Bcrypt Guard -> Session Security -> SQLAlchemy Relational Database",
    highlights: [
      "Secure user registration and login with Bcrypt password hashing",
      "Personal credential vault with add, edit, delete, and copy features",
      "Built-in deterministic password generator & dashboard analytics",
      "Deployed on Render with production SQLite/SQLAlchemy schemas"
    ],
    githubUrl: "https://github.com/yasmeenm9/keykeeper-flask",
    liveUrl: "https://keykeeper-flask.onrender.com",
    screenshots: [
      "https://raw.githubusercontent.com/yasmeenm9/keykeeper-flask/main/screenshots/dashboard.png"
    ],
    codeSnippet: `# SQLAlchemy Credential Model & User Schema
class Credential(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    service_name = db.Column(db.String(100), nullable=False)
    encrypted_password = db.Column(db.String(255), nullable=False)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'))`
  },
  {
    id: "srvmcp",
    title: "SrvMCP — Secure Agentic Financial Tool Server",
    tag: "Backend & MCP",
    tech: ["Python 3.10+", "FastMCP", "Starlette", "Uvicorn", "YFinance", "JSON-RPC"],
    summary: "High-performance Model Context Protocol (MCP) server connecting LLM agents safely with real-time financial telemetry and deterministic risk calculators.",
    architecture: "LLM Agent Request -> FastMCP Server (JSON-RPC) -> YFinance API -> Programmatic Risk Ratios -> Structured JSON Response",
    highlights: [
      "Deterministic Net-Debt-to-Revenue & Cash-to-Debt calculators avoiding math hallucinations",
      "Model Context Protocol (MCP) / JSON-RPC stream integration",
      "Custom async HTTP /test routes for ticker parameter testing",
      "Strict structured JSON outputs for direct agent consumption"
    ],
    githubUrl: "https://github.com/yasmeenm9/SrvMCP",
    liveUrl: "",
    screenshots: [],
    codeSnippet: `# FastMCP Financial Risk Tool Definition
@mcp.tool()
async def calculate_risk_ratio(ticker: str, debt: float, revenue: float) -> dict:
    ratio = debt / revenue if revenue != 0 else None
    return {
        "ticker": ticker.upper(),
        "net_debt_to_revenue": ratio,
        "status": "verified_programmatic_calculation"
    }`
  }
];

// 🧪 Mini-Projects & Early Prototypes Dataset


// 📡 API Endpoints
app.get('/api/projects/proof', (req, res) => {
  res.json(projects);
});

app.get('/api/projects/mini', (req, res) => {
  res.json(miniProjects);
});

// 2. Micro-Projects Data
// 🧪 Mini-Projects & Technical Labs Dataset
const miniProjects = [
  {
    id: "crop-health",
    title: "Smart Crop Health Analyzer",
    tag: "Machine Learning",
    tech: ["Python", "TensorFlow Lite", "Flask", "NumPy", "HTML/CSS"],
    summary: "Deep learning prototype detecting leaf diseases in Potato and Tomato crops using TFLite with automated treatment suggestions.",
    linkText: "View Code / Repo ↗",
    linkUrl: "https://github.com/yasmeenm9/smart-crop-health" // Replace with your actual repo link if different
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Interactive Dashboards",
    tag: "Data Analytics",
    tech: ["Power BI", "Tableau", "MS Excel", "Data Cleaning"],
    summary: "Exploratory analytics suite processing 100k+ row datasets in Excel to build interactive Power BI and Tableau dashboards across social media, HR attrition, and sales performance.",
    linkText: "View Repository ↗",
    linkUrl: "https://github.com/yasmeenm9/data_dashboards"
  }
];

// 📡 REST API Routes (Data Endpoints)
app.get('/api/projects', (req, res) => {
  res.json(projects);
});

app.get('/api/micro-projects', (req, res) => {
  res.json(microProjects);
});

// 📬 Contact Form Submission Endpoint
app.post('/api/contact', (req, res) => {
  const { name, email, message } = req.body;
  console.log(`📩 New Contact Message: From ${name} (${email}): ${message}`);
  res.json({ success: true, message: "Thank you! Your message was received." });
});

// 📜 Certifications & Achievements Dataset (Organized & Filtered)
const certificatesData = [
  // 🏆 TOP MILESTONE (Featured First)
  {
    title: "Smart Coder Certificate",
    issuer: "Smart Interviews",
    category: "milestone",
    featured: true,
    driveUrl: "https://drive.google.com/file/d/1MxSRtgvY-q3mHiNXMvXUwdHEpUrA4its/view?usp=sharing"
  },

  // 🎓 CORE TECHNICAL CERTIFICATIONS (Category updated to 'technical')
  {
    title: "Oracle Certified Foundations Associate (SQL)",
    issuer: "Oracle University",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1wQ2hyCMFjI6ImvmDRv2DiizxyvZJe5uh/view?usp=drive_link"
  },
  {
    title: "Data Science for Engineers",
    issuer: "NPTEL / IIT Madras",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1YBnUDSL_VujADG2vxlI-kHehL28QVv3Q/view?usp=drive_link"
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1528fUq2DMSh73Q-uU1_56m2lR4W8EJaP/view?usp=drive_link"
  },
  {
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1QaQ3tbwVdbFq-1hRVd6056dMBu2vUZ50/view?usp=drive_link"
  },
  {
    title: "Power BI for Business Applications (20 Hour)",
    issuer: "Microsoft / AICTE",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1zW8B9ICPFGebudZMzS8DGFOIVhXuwU-D/view?usp=drive_link"
  },
  {
    title: "Remote Sensing Data Analytics",
    issuer: "ISRO",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1zfU5nEyu6oHEPZsK2K7-U1XV_qnJA8_l/view?usp=drive_link"
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Infosys Springboard",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/163Fd_9rzeOmFKH3ng0CG_7T99RGHHhCo/view?usp=drive_link"
  },
  {
    title: "Angular Course Completion",
    issuer: "Infosys Springboard",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1Us0jckomXmBED0dFAaEDJ4uzJOvED4VD/view?usp=drive_link"
  },
  {
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    category: "technical",
    driveUrl: "https://drive.google.com/file/d/1kHvDObj3WddTK7r_PcdSDm8-7nK5s5ec/view?usp=drive_link"
  },

  // 💼 INTERNSHIPS & VIRTUAL PROGRAMS
  {
    title: "AI Image Annotation Internship",
    issuer: "Student Tribe",
    category: "internship",
    driveUrl: "https://drive.google.com/file/d/1SZyxTmSt_c_vNEuVXMzWDCE8nTm1qmkd/view?usp=drive_link"
  },
  {
    title: "Virtual Internship Program (Agentic AI & Flows)",
    issuer: "ServiceNow University / AICTE",
    category: "internship",
    driveUrl: "https://drive.google.com/file/d/171H-DT3lAgNgg3mHawbTmZ5HFWef47SX/view?usp=drive_link"
  },
  {
    title: "AI & Machine Learning Internship (6 Weeks)",
    issuer: "AICTE / Edunet Foundation",
    category: "internship",
    driveUrl: "https://drive.google.com/file/d/1Wj9C-atYT335guzjsLS8KWQoVoo_NZGb/view?usp=drive_link"
  },
  {
    title: "Android Developer Virtual Internship (10 Weeks)",
    issuer: "Google for Developers / EduSkills",
    category: "internship",
    driveUrl: "https://drive.google.com/file/d/1r8KmZgctxa_gw_1qsZ57rXG7Z8AkT6a9/view?usp=drive_link"
  },
  {
    title: "Microsoft Azure Virtual Internship (4 Weeks)",
    issuer: "Microsoft / AICTE",
    category: "internship",
    driveUrl: "https://drive.google.com/file/d/1unT9VU1IXzyA7rvPKlSPHilLg3DpPd30/view?usp=drive_link"
  },
  
  // 🚀 HACKATHONS & COMPETITIONS
  {
    title: "Adobe India Hackathon",
    issuer: "Adobe",
    category: "hackathon",
    driveUrl: "https://drive.google.com/file/d/1-AY3y1oQKii2yoJMItMg7yPDRZAykNY9/view?usp=drive_link"
  },
  {
    title: "National AIML Hackathon",
    issuer: "IIT Hyderabad (IITH)",
    category: "hackathon",
    driveUrl: "https://drive.google.com/file/d/1BJeL8eUQTwIVM2PeV5QcHWZW-RwRRlOX/view?usp=drive_link"
  }
];

// 📡 API Route to serve certificates
app.get('/api/certificates', (req, res) => {
  res.json(certificatesData);
});

// Serve the index.html on root path
// With standard Express catch-all:
app.get('/*splat', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start listening
app.listen(PORT, () => {
  console.log(`🚀 Node.js backend server running at http://localhost:${PORT}`);
});