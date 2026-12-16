
export const profile = {
  name: "Harry Mariscotes",
  tagline: "Computer Science graduate. I build and test web apps.",
  intro:
    "I build full-stack web apps in TypeScript, Node.js, React and SQL, and write automated tests alongside the code. I graduated from the University of Canterbury in 2024 and have worked in Scrum teams on projects like a sports-team app and a charging-station routing app.",
  location: "Christchurch, New Zealand",
  email: "harrymariscotes1@gmail.com",
  linkedin: "https://www.linkedin.com/in/harry-mariscotes-9bb3a1243",
  github: "",
  photo: "/pic.jpg",
};

export const scenario = [
  { kw: "Feature:", text: "Harry Mariscotes", indent: 0 },
  { kw: "Scenario:", text: "Joining a Scrum team", indent: 1 },
  { kw: "Given", text: "a web app with a release coming up", indent: 2 },
  { kw: "When", text: "Harry picks up a ticket", indent: 2 },
  { kw: "Then", text: "the feature comes with tests", indent: 2 },
];

export const projects = [
  {
    title: "Film Review Website",
    blurb:
      "A full-stack app where people register, log in, upload films and leave reviews. It has JWT authentication, a REST API in Express and a React frontend backed by MySQL.",
    stack: "React, TypeScript, Node.js, Express, MySQL, Tailwind CSS",
    repo: "",
  },
  {
    title: "Team Sports Web App",
    blurb:
      "A mobile-friendly app for scheduling, stats tracking and player reviews, with data visualisations from wearables for coaching and debriefs. Built by a Scrum team, with automated Cucumber tests.",
    stack: "Java, Spring, MySQL, Cucumber, Bootstrap, GitLab",
    repo: "",
  },
  {
    title: "Electric Charging Station Routing App",
    blurb:
      "Tracks electric charging stations across New Zealand and plans map-based routes through a third-party API. I worked on the database design, unit tests and continuous integration.",
    stack: "Java, SQL, map APIs",
    repo: "",
  },
  {
    title: "Adventure Game",
    blurb: "A standalone game built with a partner, structured with the Observer and MVC design patterns.",
    stack: "Java, Swing",
    repo: "",
  },
];

export const skills = [
  { label: "Languages", items: "TypeScript, JavaScript, Java, Python, SQL, C/C#, HTML, CSS" },
  { label: "Web and backend", items: "Node.js, Express, React, Next.js, Vite, Spring, REST APIs, JWT, Tailwind CSS, Bootstrap" },
  { label: "Databases", items: "MySQL" },
  { label: "Testing and delivery", items: "Cucumber, Java unit tests, CI/CD, Git, GitLab, Scrum" },
  { label: "Tools", items: "AI coding assistants" },
];

export const background = [
  { when: "Dec 2024", what: "Bachelor of Computer Science, University of Canterbury" },
  { when: "Feb 2023 – Nov 2024", what: "Student Mentor, University of Canterbury. I helped new students settle into university life." },
  { when: "2022 – now", what: "Kitchen Hand Assistant, Bupa Parkstone Care Home" },
];
