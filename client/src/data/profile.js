// ---------------------------------------------------------------------------
// profile.js
// Single source of truth for all the personal content shown on the site.
// Pages import from here, so updating a detail (phone, project, degree...)
// only needs to be done in this file.
// ---------------------------------------------------------------------------

export const profile = {
  fullName: "Zaloa Fernández Soto",
  firstName: "Zaloa",
  initials: "ZFS",
  headline: "Computer Engineering & Data Science and AI student",
  tagline: "Information systems and AI solutions for business",
  portraitPath: "/images/zaloa-portrait.jpg",
  resumePath: "/resume/Zaloa_Fernandez_Soto_Resume.pdf",
  mission:
    "To turn data into clear, reliable decisions by building information systems and AI solutions that create measurable value for businesses and the people who work in them.",
  bio: [
    "I am a Spanish student completing a double degree in Computer Engineering and Data Science and AI at the University of Deusto, and I am currently spending an exchange semester in Toronto as a Software Engineering student at Centennial College.",
    "I am passionate about data analysis and technology applied to business. My coursework and team projects cover machine learning, databases, web engineering and project management, and I enjoy turning that mix into solutions that work in real company environments.",
    "I am looking for an internship where I can contribute to data-driven projects and keep growing alongside high-performing teams.",
  ],
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "B2" },
    { name: "Basque", level: "B2" },
  ],
  skills: {
    "Programming languages": ["Python", "R", "Java", "C / C++", "SQL", "LaTeX"],
    "Tools and software": [
      "SAP Business One",
      "Microsoft Project",
      "Power BI",
      "Tableau",
      "Microsoft Office 365",
      "Git / GitHub",
      "Jupyter Notebook",
      "VS Code",
    ],
    "Professional skills": [
      "Data analysis and visualisation",
      "Machine learning and AI",
      "Project management (PMBOK)",
      "Databases and SQL",
      "Clear communication",
      "Multidisciplinary teamwork",
    ],
  },
  contact: {
    email: "zaloafernandezsoto@gmail.com",
    phone: "+34 676 17 76 45",
    phoneLink: "+34676177645",
    location: "Vitoria-Gasteiz / Bilbao, Spain",
    currentLocation: "Currently in Toronto, Canada",
    linkedin: "https://www.linkedin.com/in/zaloa-fernandezsoto",
    github: "https://github.com/ZaloaFernandezSoto",
  },
};

// Navigation entries, in the order they appear in the navigation bar.
export const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "About Me", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Education", path: "/education" },
  { label: "Services", path: "/services" },
  { label: "Contact Me", path: "/contact" },
];

// Projects highlighted on the Projects page.
export const projects = [
  {
    id: "tep-fault-detection",
    title: "Industrial Fault Detection System",
    subtitle: "Data Analytics for Industry · Group project",
    image: "/images/project-fault-detection.svg",
    imageBackground: "#0F1B3D",
    imageAlt: "Illustration of sensor signals and a neural network detecting a fault",
    description:
      "An end-to-end system that detects and classifies faults in the Tennessee Eastman chemical process, covering 22 operating modes (1 normal and 21 fault types) across 52 process variables.",
    role:
      "Contributed to the full pipeline: exploratory data analysis, training and tuning of a Random Forest (grid search with cross-validation) and an LSTM network, a BentoML prediction API and an interactive Streamlit dashboard for real-time monitoring.",
    outcome:
      "Delivered a working monitoring application. Both models reached about 58% accuracy on the 22-class problem, and a hybrid strategy uses the fast Random Forest for screening and the LSTM for confirmation.",
    technologies: ["Python", "scikit-learn", "TensorFlow / Keras", "BentoML", "Streamlit", "Plotly"],
    repositoryUrl: "https://github.com/ZaloaFernandezSoto/ProyectoFinal_Grupo03",
  },
  {
    id: "online-recipe-book",
    title: "Online Recipe Book",
    subtitle: "Web Engineering · Full-stack web application",
    image: "/images/project-recipe-book.svg",
    imageBackground: "#FFE9E4",
    imageAlt: "Illustration of a recipe card with ingredients and a search bar",
    description:
      "A recipe catalogue built with Django where visitors can browse recipes, dish types and ingredients, search recipes and add new ones through a form.",
    role:
      "Developed the application with Django: relational data model (recipes, dish types and ingredients with many-to-many relations), views and templates, search, a creation form and the cloud deployment configuration.",
    outcome:
      "A complete, database-backed web application with list and detail pages, search and recipe creation, prepared for deployment on Render with WhiteNoise and Gunicorn.",
    technologies: ["Python", "Django", "SQLite", "HTML / CSS", "Render"],
    repositoryUrl: "https://github.com/ZaloaFernandezSoto/IW-BI-11-E3",
  },
  {
    id: "theme-park-website",
    title: "Theme Park Travel Website",
    subtitle: "Web Engineering · Multi-page website",
    image: "/images/project-theme-park-site.svg",
    imageBackground: "#EEF0F8",
    imageAlt: "Illustration of a website layout with a hero banner and content cards",
    description:
      "A responsive multi-page tourism website with a landing page, attractions, hotels, ticket information and a contact page.",
    role:
      "Designed and built every page with semantic HTML and hand-written CSS, including the navigation, card layouts, image galleries and the contact form.",
    outcome:
      "A polished, consistent website that applies the fundamentals of web design: structure, navigation, responsive layout and visual hierarchy.",
    technologies: ["HTML5", "CSS3", "Responsive design"],
    repositoryUrl: "https://github.com/ZaloaFernandezSoto/IW_58053220R_E1",
  },
];

// Education timeline for the Education page (most recent first).
export const education = [
  {
    id: "centennial",
    period: "Exchange semester · 2026",
    degree: "Software Engineering (Exchange Program)",
    institution: "Centennial College",
    place: "Toronto, Canada",
    details: [
      "One-semester exchange program as a Software Engineering student.",
      "Studying software development in an international, English-speaking environment.",
    ],
  },
  {
    id: "deusto",
    period: "2022 – Present",
    degree: "Double Degree in Computer Engineering + Data Science and AI",
    institution: "University of Deusto",
    place: "Bilbao, Spain",
    details: [
      "Advanced training in programming, software development, systems architecture and data management.",
      "Specialisation in data analysis, statistical modelling, machine learning and AI-based solutions.",
      "Key courses: Project Management, Data Science, Deep Learning, Databases, Advanced Statistics, Information Security, Information Systems, Computer Networks, Web Engineering, Machine Learning, Data Analytics for Industry.",
      "Outstanding results in Data Analytics for Industry (9.0), Reinforcement Learning (8.3), Advanced Statistics (8.3) and Data Science (8.0).",
    ],
  },
  {
    id: "baccalaureate",
    period: "2020 – 2022",
    degree: "Baccalaureate in Health Sciences",
    institution: "Colegio Carmelitas Sagrado Corazón",
    place: "Vitoria-Gasteiz, Spain",
    details: [
      "Studies in biology, chemistry, mathematics and physics, building a strong base in critical analysis and the scientific method.",
    ],
  },
];

// Practical experience shown below the education timeline.
export const experience = [
  {
    id: "ms-project",
    period: "2023 – 2024",
    title: "Project Management with Microsoft Project",
    context: "Academic projects · University of Deusto",
    summary:
      "Planned, tracked and controlled projects using Microsoft Project and PMBOK methodologies, including milestones, resource management, critical path analysis and progress reports.",
  },
  {
    id: "sap",
    period: "2024 – 2025",
    title: "SAP Business One: Business Management",
    context: "Practical training · University of Deusto",
    summary:
      "Hands-on practice with the finance, purchasing, sales and inventory modules, and an understanding of integrated ERP information flows applied to decision-making.",
  },
  {
    id: "data-analysis",
    period: "2023 – 2025",
    title: "Data Analysis and Visualisation",
    context: "Academic projects · University of Deusto",
    summary:
      "Built dashboards and reports with Python (Pandas, Matplotlib, Seaborn) and BI tools, developed classification and regression models in R and Python, and used SQL in team projects on relational databases.",
  },
];

// Services listed on the Services page.
export const services = [
  {
    id: "information-systems-consulting",
    title: "Information Systems Consulting",
    image: "/images/service-consulting.svg",
    imageAlt: "Illustration of connected business systems and a process diagram",
    description:
      "Analysis of how information flows through your organisation, with recommendations on ERP, databases and process improvements that support better decisions.",
  },
  {
    id: "ai-for-business",
    title: "AI for Business",
    image: "/images/service-ai.svg",
    imageAlt: "Illustration of a neural network connected to business metrics",
    description:
      "Practical machine learning and AI solutions for companies: identifying where AI adds value, building and evaluating models, and integrating them into daily operations.",
  },
  {
    id: "data-analytics",
    title: "Data Analytics and Dashboards",
    image: "/images/service-analytics.svg",
    imageAlt: "Illustration of a dashboard with charts",
    description:
      "Data cleaning, exploration and clear visual reporting with Python, SQL, Power BI and Tableau, so teams can see what the numbers are really saying.",
  },
  {
    id: "web-development",
    title: "Web Application Development",
    image: "/images/service-web.svg",
    imageAlt: "Illustration of a browser window with code",
    description:
      "Responsive websites and data-driven web applications built with modern tools such as React and Django, from first design to deployment.",
  },
];
