/* ============ EDIT ME ============
   Fill these in and the matching links / photo / lists appear.
   Anything left empty stays hidden or shows a placeholder — nothing is invented. */
const CONFIG = {
  photo: "media/mahmoud-ayman.jpeg",
  email: "mahmoud8385451@gmail.com",
  github: "",       // Add your GitHub profile URL
  linkedin: "https://www.linkedin.com/in/mahmoud-ayamn-ba00b0387",
  instagram: "https://instagram.com/7hod2a_ayman",
  facebook: "https://facebook.com/ma7moudai",
  formEndpoint: "", // Optional POST endpoint (JSON) for the contact form
  achievements: [
    { title: "Telegram Customer-Service Chatbot", detail: "Built an n8n workflow with Telegram, an AI Agent, Groq Chat Model, memory, and booking/cancellation routing.", year: "2026" },
    { title: "AI-Based Turtle & Microplastics Detection", detail: "Computer Vision project using YOLOv11 for turtle detection and microplastics identification." },
    { title: "MINT Squad — 2-Day Program", detail: "Completed the MINT Squad 2-Day Program organized by OBM Education.", year: "2025" }
  ],
  certificates: [
    { category: "AI & MACHINE LEARNING", image: "media/certificates/hcia-ai-v4-course.png", title: "HCIA-AI V4.0 Course — Huawei ICT Academy" },
    { category: "AI & MACHINE LEARNING", image: "media/certificates/overview-of-ai.png", title: "Overview of AI" },
    { category: "PROGRAMMING LANGUAGES", image: "media/certificates/python-programming-basics.png", title: "Python Programming Basics" },
    { category: "MARKETING", image: "media/certificates/marketing-ma3aref.jpeg", title: "Marketing + Advertising Writing — M3aarf" },
    { category: "MARKETING", image: "media/certificates/marketing-ats-news.png", title: "Marketing Team — ATS News | Certificate of Participation" },
    { category: "PROGRAMS & DEVELOPMENT", image: "media/certificates/mint-squad-certificate.jpg", title: "MINT Squad — 2-Day Program | OBM Education (2025)" }
  ]
};

const PROJECTS = {
  yolo: {
    cat: "AI FOR ENVIRONMENT",
    title: "AI-Based Turtle & Microplastics Detection",
    overview: "A computer vision project using YOLOv11 for turtle detection and microplastics identification, exploring AI applications in marine wildlife monitoring and pollution analysis.",
    facts: [["Model","YOLOv11"],["Task","Object Detection"],["Field","Marine Environmental Monitoring"],["Focus","Turtle Detection & Microplastics"]],
    problem: "Marine ecosystems face threats from plastic pollution. This project explores how computer vision can support environmental monitoring.",
    approach: "Developed a computer vision workflow using YOLOv11 and image data to detect target objects.",
    tech: ["Python","YOLOv11","Computer Vision","Deep Learning","Object Detection"],
    learned: "Working with an object-detection model, image data, and practical AI applications for environmental challenges.",
    result: "Watch the project demonstration below. Add measured evaluation metrics here when available.",
    video: "media/turtle-demo.mp4",
    videoPicker: true
  },
  bot: {
    cat: "AI AUTOMATION",
    title: "Telegram Chatbot to Game Over Store — n8n Automation",
    overview: "A Telegram customer-service chatbot workflow for Game Over Store. It uses an AI Agent connected to a Groq chat model and conversation memory, then routes responses for booking confirmations, cancellation requests, and general customer messages.",
    facts: [["Platform","n8n"],["Channel","Telegram Bot"],["AI Model Provider","Groq"],["Workflow","Bookings, cancellations & customer replies"]],
    problem: "Provide a faster, more consistent way to answer customer questions and collect booking details through Telegram.",
    approach: "A Telegram Trigger passes incoming messages to an AI Agent. The agent uses a Groq chat model and memory; a Switch routes outputs to the appropriate Telegram response path.",
    learned: "Workflow orchestration, connecting a chat model to an AI Agent, conversation memory, and conditional routing in n8n.",
    images: ["media/projects/game-over-telegram-workflow.png"],
    downloads: [{ label: "Download n8n Workflow JSON", file: "media/projects/game-over-telegram-chatbot.json", filename: "game-over-telegram-chatbot.json" }],
    tech: ["n8n","Telegram Bot API","AI Agent","Groq Chat Model","Conversation Memory","Switch Routing"]
  },
  web: {
    cat: "PYTHON DEVELOPMENT",
    title: "Task Management Application — Python & KivyMD",
    overview: "A task management application built with Python and KivyMD, featuring a graphical interface for organizing and managing tasks.",
    facts: [["Field","Application Development"],["Language","Python"],["UI Framework","KivyMD"]],
    tech: ["Python","KivyMD","GUI Development"]
  },
  exp: {
    cat: "PYTHON DEVELOPMENT",
    title: "ATM Management System — Python",
    overview: "A Python-based ATM simulation featuring user authentication and account management, including deposits, withdrawals, balance inquiries, and transaction reporting using JSON data storage.",
    facts: [["Language","Python"],["Storage","JSON"],["Features","Account & Transaction Management"]],
    tech: ["Python","JSON","File Handling"]
  }
};
/* In the turtle project details, choose a video from your device to preview it locally.
   The video is not uploaded to a server. */
