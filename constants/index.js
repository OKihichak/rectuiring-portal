const jobs = [
  {
    id: 1,
    title: "Senior Software Engineer",
    slug: "senior-software-engineer",

    category: "Engineering",
    city: "Berlin",

    employmentType: "Full-time",
    experienceLevel: "Senior",

    salaryMin: 70000,
    salaryMax: 90000,

    description:
      "We are looking for an experienced Software Engineer to join our engineering team and help build scalable web applications.",

    responsibilities: [
      "Develop scalable frontend and backend solutions",
      "Collaborate with cross-functional teams",
      "Review code and mentor junior developers",
      "Participate in architecture discussions"
    ],

    requirements: [
      "3+ years of React experience",
      "Experience with TypeScript",
      "Knowledge of REST APIs",
      "Team player"
    ],

    benefits: [
      "Remote work",
      "Flexible working hours",
      "Modern equipment",
      "Learning budget"
    ],

    createdAt: "2026-06-13"
  },

  {
    id: 2,
    title: "System Engineer",
    slug: "system-engineer",

    category: "Infrastructure",
    city: "Munich",

    employmentType: "Full-time",
    experienceLevel: "Mid-Level",

    salaryMin: 65000,
    salaryMax: 85000,

    description:
      "Maintain and improve company infrastructure and cloud systems.",

    responsibilities: [
      "Manage Linux servers",
      "Monitor system performance",
      "Maintain cloud infrastructure",
      "Improve deployment processes"
    ],

    requirements: [
      "Linux administration",
      "Docker",
      "Networking knowledge",
      "AWS experience"
    ],

    benefits: [
      "Hybrid work",
      "Health insurance",
      "Training budget"
    ],

    createdAt: "2026-06-12"
  },

  {
    id: 3,
    title: "Product Manager",
    slug: "product-manager",

    category: "Management",
    city: "Hamburg",

    employmentType: "Full-time",
    experienceLevel: "Senior",

    salaryMin: 75000,
    salaryMax: 100000,

    description:
      "Lead product development and collaborate with stakeholders.",

    responsibilities: [
      "Define product vision",
      "Manage product roadmap",
      "Coordinate with stakeholders",
      "Analyze market trends"
    ],

    requirements: [
      "Agile experience",
      "Leadership skills",
      "Strong communication"
    ],

    benefits: [
      "Bonus program",
      "Remote work",
      "Career growth"
    ],

    createdAt: "2026-06-11"
  },

  {
    id: 4,
    title: "Frontend Developer",
    slug: "frontend-developer",

    category: "Engineering",
    city: "Berlin",

    employmentType: "Full-time",
    experienceLevel: "Mid-Level",

    salaryMin: 55000,
    salaryMax: 75000,

    description:
      "Build modern user interfaces using React and TypeScript.",

    responsibilities: [
      "Develop React applications",
      "Create responsive UI components",
      "Work with backend APIs",
      "Improve user experience"
    ],

    requirements: [
      "React",
      "TypeScript",
      "Tailwind CSS"
    ],

    benefits: [
      "Remote-first",
      "Flexible hours",
      "Learning budget"
    ],

    createdAt: "2026-06-10"
  },

  {
    id: 5,
    title: "HR Specialist",
    slug: "hr-specialist",

    category: "Human Resources",
    city: "Frankfurt",

    employmentType: "Part-time",
    experienceLevel: "Mid-Level",

    salaryMin: 40000,
    salaryMax: 55000,

    description:
      "Manage recruitment processes and employee relations.",

    responsibilities: [
      "Screen candidates",
      "Coordinate interviews",
      "Manage onboarding",
      "Support employee relations"
    ],

    requirements: [
      "Recruitment experience",
      "Communication skills",
      "Organization skills"
    ],

    benefits: [
      "Flexible schedule",
      "Professional development"
    ],

    createdAt: "2026-06-09"
  }
];


const applications = [
  {
    id: 1,
    jobId: 1,

    firstName: "John",
    lastName: "Doe",

    email: "john.doe@email.com",
    phone: "+49 170 1234567",

    expectedSalary: 80000,

    linkedin: "https://linkedin.com/in/johndoe",

    cvUrl: "/mock-cvs/john-doe.pdf",

    status: "pending",

    appliedAt: "2026-06-13"
  },

  {
    id: 2,
    jobId: 1,

    firstName: "Anna",
    lastName: "Schmidt",

    email: "anna@email.com",
    phone: "+49 170 9876543",

    expectedSalary: 75000,

    linkedin: "https://linkedin.com/in/annaschmidt",

    cvUrl: "/mock-cvs/anna-schmidt.pdf",

    status: "review",

    appliedAt: "2026-06-12"
  },

  {
    id: 3,
    jobId: 2,

    firstName: "Max",
    lastName: "Müller",

    email: "max@email.com",
    phone: "+49 171 1111111",

    expectedSalary: 70000,

    linkedin: "https://linkedin.com/in/maxmuller",

    cvUrl: "/mock-cvs/max-muller.pdf",

    status: "accepted",

    appliedAt: "2026-06-11"
  },

  {
    id: 4,
    jobId: 4,

    firstName: "Sarah",
    lastName: "Johnson",

    email: "sarah@email.com",
    phone: "+49 172 2222222",

    expectedSalary: 65000,

    linkedin: "https://linkedin.com/in/sarahjohnson",

    cvUrl: "/mock-cvs/sarah-johnson.pdf",

    status: "pending",

    appliedAt: "2026-06-10"
  },

  {
    id: 5,
    jobId: 3,

    firstName: "David",
    lastName: "Brown",

    email: "david@email.com",
    phone: "+49 173 3333333",

    expectedSalary: 90000,

    linkedin: "https://linkedin.com/in/davidbrown",

    cvUrl: "/mock-cvs/david-brown.pdf",

    status: "declined",

    appliedAt: "2026-06-09"
  }
];


export { jobs, applications };