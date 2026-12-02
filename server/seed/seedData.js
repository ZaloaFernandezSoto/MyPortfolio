// ---------------------------------------------------------------------------
// seedData.js
// Sample documents inserted by "npm run seed". They use the real content of the
// portfolio (projects and education). Dates are approximate: project dates are
// the date of the last commit of each repository; edit them here if needed.
// ---------------------------------------------------------------------------
const owner = {
  firstname: "Zaloa",
  lastname: "Fernández Soto",
  email: "zaloafernandezsoto@gmail.com",
};

export const contacts = [
  { firstname: "Ana", lastname: "López", email: "ana.lopez@example.com" },
  { firstname: "Michael", lastname: "Brown", email: "michael.brown@example.com" },
];

export const projects = [
  {
    ...owner,
    title: "Industrial Fault Detection System",
    completion: new Date("2025-12-16"),
    description:
      "Fault detection and classification across 22 operating modes of the Tennessee Eastman process using a Random Forest, an LSTM network, a BentoML API and a Streamlit dashboard.",
  },
  {
    ...owner,
    title: "Online Recipe Book",
    completion: new Date("2025-12-08"),
    description:
      "Django web application to browse, search and add recipes, dish types and ingredients, prepared for deployment on Render.",
  },
  {
    ...owner,
    title: "Theme Park Travel Website",
    completion: new Date("2025-10-06"),
    description:
      "Responsive multi-page tourism website built with semantic HTML and CSS: attractions, hotels, tickets and contact.",
  },
];

export const qualifications = [
  {
    ...owner,
    title: "Baccalaureate in Health Sciences",
    completion: new Date("2022-06-30"),
    description: "Colegio Carmelitas Sagrado Corazón, Vitoria-Gasteiz. Biology, chemistry, mathematics and physics.",
  },
  {
    ...owner,
    title: "Double Degree in Computer Engineering + Data Science and AI",
    completion: new Date("2027-06-30"),
    description:
      "University of Deusto, Bilbao (2022 - present). Programming, databases, machine learning, web engineering and project management. The completion date is the expected graduation date.",
  },
  {
    ...owner,
    title: "Software Engineering (Exchange Program)",
    completion: new Date("2026-12-18"),
    description: "Centennial College, Toronto. One-semester exchange as a Software Engineering student.",
  },
];

// The password is added by the seed script from SEED_USER_PASSWORD (.env).
export const user = {
  name: "Zaloa Fernández Soto",
  email: "zaloafernandezsoto@gmail.com",
};
