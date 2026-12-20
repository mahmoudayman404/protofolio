
/* ============ EDIT ME ============
   All files are in the same folder as index.html.
   No "media/" prefix is used in any path.
*/

const CONFIG = {
  photo: "photo-circle.jpg",
  email: "mahmoud835451@gmail.com",
  github: "https://github.com/mahmoudayman404",
  linkedin: "https://www.linkedin.com/in/mahmoud-ayamn-ba00b0387",
  instagram: "https://www.instagram.com/7od2a_ayman/",
  facebook: "https://www.facebook.com/share/1F1j9hW3NX/",

  achievements: [
    {
      title: "Telegram Customer-Service Chatbot",
      detail: "Built an n8n workflow with Telegram, an AI Agent, Groq Chat Model, memory, and booking/cancellation routing.",
      year: "2026"
    },
    {
      title: "AI-Based Turtle & Microplastics Detection",
      detail: "Computer Vision project using YOLOv11 for turtle detection and microplastics identification."
    },
    {
      title: "MINT Squad — 2-Day Program",
      detail: "Completed the MINT Squad 2-Day Program organized by OBM Education.",
      year: "2025"
    }
  ],

  certificates: [
    {
      category: "AI & MACHINE LEARNING",
      image: "hcia-ai-v4-course.png",
      title: "HCIA-AI V4.0 Course — Huawei ICT Academy"
    },
    {
      category: "AI & MACHINE LEARNING",
      image: "overview-of-ai.png",
      title: "Overview of AI"
    },
    {
      category: "PROGRAMMING LANGUAGES",
      image: "python-programming-basics.png",
      title: "Python Programming Basics"
    },
    {
      category: "MARKETING",
      image: "marketing-ma3aref.jpeg",
      title: "Marketing + Advertising Writing — M3aarf"
    },
    {
      category: "MARKETING",
      image: "marketing-ats-news.png",
      title: "Marketing Team — ATS News | Certificate of Participation"
    },
    {
      category: "PROGRAMS & DEVELOPMENT",
      image: "mint-squad-certificate.jpg",
      title: "MINT Squad — 2-Day Program | OBM Education (2025)"
    }
  ]
};


const PROJECTS = {

  yolo: {
    cat: "AI FOR ENVIRONMENT",
    title: "AI-Based Turtle & Microplastics Detection",

    overview: "A computer vision project using YOLOv11 for turtle detection and microplastics identification, exploring AI applications in marine wildlife monitoring and pollution analysis.",

    facts: [
      ["Model", "YOLOv11"],
      ["Task", "Object Detection"],
      ["Field", "Marine Environmental Monitoring"],
      ["Focus", "Turtle Detection & Microplastics"]
    ],

    problem: "Marine ecosystems face threats from plastic pollution. This project explores how computer vision can support environmental monitoring.",

    approach: "Developed a computer vision workflow using YOLOv11 and image data to detect target objects.",

    tech: [
      "Python",
      "YOLOv11",
      "Computer Vision",
      "Deep Learning",
      "Object Detection"
    ],

    learned: "Working with an object-detection model, image data, and practical AI applications for environmental challenges.",

    result: "A working prototype: the onboard camera feeds a YOLOv11 model that flags microplastics in water, and the device switches on UV treatment based on the plastic-to-water ratio it measures. The demo video below shows it running.",

    video: "turtle-demo.mp4",
    videoPicker: true
  },


  bot: {
    cat: "AI AUTOMATION",
    title: "Telegram Chatbot to Game Over Store — n8n Automation",

    overview: "A Telegram customer-service chatbot workflow for Game Over Store. It uses an AI Agent connected to a Groq chat model and conversation memory, then routes responses for booking confirmations, cancellation requests, and general customer messages.",

    facts: [
      ["Platform", "n8n"],
      ["Channel", "Telegram Bot"],
      ["AI Model Provider", "Groq"],
      ["Workflow", "Bookings, cancellations & customer replies"]
    ],

    problem: "Provide a faster, more consistent way to answer customer questions and collect booking details through Telegram.",

    approach: "A Telegram Trigger passes incoming messages to an AI Agent. The agent uses a Groq chat model and memory; a Switch routes outputs to the appropriate Telegram response path.",

    learned: "Workflow orchestration, connecting a chat model to an AI Agent, conversation memory, and conditional routing in n8n.",

    images: [
      "game-over-telegram-workflow.png"
    ],

    downloads: [
      {
        label: "Download n8n Workflow JSON",
        file: "game-over-telegram-chatbot.json",
        filename: "game-over-telegram-chatbot.json"
      }
    ],

    tech: [
      "n8n",
      "Telegram Bot API",
      "AI Agent",
      "Groq Chat Model",
      "Conversation Memory",
      "Switch Routing"
    ]
  },


  web: {
    cat: "PYTHON DEVELOPMENT",
    title: "Task Management Application — Python & KivyMD",

    overview: "A task management application built with Python and KivyMD, featuring a graphical interface for organizing and managing tasks.",

    facts: [
      ["Field", "Application Development"],
      ["Language", "Python"],
      ["UI Framework", "KivyMD"]
    ],

    tech: [
      "Python",
      "KivyMD",
      "GUI Development"
    ]
  },


  exp: {
    cat: "PYTHON DEVELOPMENT",
    title: "ATM Management System — Python",

    overview: "A Python-based ATM simulation featuring user authentication and account management, including deposits, withdrawals, balance inquiries, and transaction reporting using JSON data storage.",

    facts: [
      ["Language", "Python"],
      ["Storage", "JSON"],
      ["Features", "Account & Transaction Management"]
    ],

    tech: [
      "Python",
      "JSON",
      "File Handling"
    ]
  },

  platform: {
    cat: "EDUCATION PLATFORM",
    title: "Mahmoud Ayman AI — School Learning Platform",

    overview: "A learning platform built for the second-year AI in Data Engineering curriculum at my school: learning paths, a question bank, quizzes and unit exams, a curriculum-locked assistant, and an admin area for uploading questions.",

    facts: [
      ["Field", "EdTech"],
      ["Curriculum", "AI in Data Engineering"],
      ["Content", "Quizzes, unit exams & learning paths"],
      ["Admin", "Question upload by Excel or paste"]
    ],

    problem: "Students in my class needed one place to practise the whole curriculum instead of scattered PDFs and paper quizzes.",

    approach: "Built a static web app with per-unit learning paths, a large question bank, timed quizzes and unit exams, plus an admin area where questions are uploaded and the assistant is locked to curriculum content only.",

    learned: "Structuring a large question bank, building exam logic, keeping an AI assistant inside a content boundary, and shipping on Cloudflare Pages.",

    demo: "https://mahmoud-ayman-ai.pages.dev/",

    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Cloudflare Pages",
      "AI Assistant"
    ]
  },

  paris: {
    cat: "WEB DEVELOPMENT",
    title: "PARIS Gaming & Cafe — Full Cafe Website",

    overview: "A complete Arabic website for PARIS Gaming & Cafe: PlayStation, billiard and ping-pong rooms on a live timer, orders placed during the session, invoices, and an admin dashboard that follows every open session.",

    facts: [
      ["Field", "Gaming cafe operations"],
      ["Language", "Arabic (RTL)"],
      ["Units", "PlayStation · Billiard · Ping-pong"],
      ["Role", "Design + build"]
    ],

    problem: "The cafe ran sessions and orders by hand: someone had to watch the clock on every room, write each order down, and add it all up when the customer wanted to leave.",

    approach: "Built a single-page web app where every unit starts a timed session, orders are added to that session as they happen, and the invoice is worked out from the time played plus the order lines. An admin dashboard shows the open sessions, their orders and the invoice numbers.",

    learned: "Modelling a live session with a running timer and order lines, keeping the numbers right when several rooms are open at once, and building a full Arabic RTL interface.",

    result: "A working site the cafe can actually use: start a session, order during play, and settle the invoice for exactly the time played.",

    tech: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "RTL Arabic"
    ],

    demo: "https://mahmoudayman404.github.io/paris-gaming-cafe/"
  },
};


/*
  FILE STRUCTURE:
  Keep these files in the same folder as index.html:

  index.html
  config.js
  script.js
  photo.jpg
  turtle-demo.mp4
  hcia-ai-v4-course.png
  overview-of-ai.png
  python-programming-basics.png
  marketing-ma3aref.jpeg
  marketing-ats-news.png
  mint-squad-certificate.jpg
  game-over-telegram-workflow.png
  game-over-telegram-chatbot.json

  IMPORTANT:
  - All paths above are relative to the HTML page.
  - Video display requires script.js to render PROJECTS.yolo.video.
  - videoPicker requires existing picker functionality in script.js.
  - Keep the existing index.html and script.js files.
*/
