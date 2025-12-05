
export const mockProjects = [
  {
    id: 1,
    title: "AI-Powered Chatbot for Campus Support",
    description: "Developing a chatbot using NLP to assist students with common campus queries like schedules, locations, and events.",
    faculty: "Computer Science",
    status: "Open",
    deadline: "2025-05-15",
    spots: 3,
    taken: 1,
    tags: ["AI", "Python", "NLP"]
  },
  {
    id: 2,
    title: "Smart Greenhouse Monitoring System",
    description: "IoT based system to monitor and control temperature, humidity, and soil moisture in the university greenhouse.",
    faculty: "Engineering",
    status: "In Progress",
    deadline: "2025-04-20",
    spots: 4,
    taken: 4,
    tags: ["IoT", "Arduino", "Sensors"]
  },
  {
    id: 3,
    title: "Digital Marketing Strategy for Local NGO",
    description: "Creating and implementing a comprehensive digital marketing campaign for a partner NGO to increase awareness.",
    faculty: "Business",
    status: "Open",
    deadline: "2025-06-01",
    spots: 2,
    taken: 0,
    tags: ["Marketing", "Social Media", "SEO"]
  },
  {
    id: 4,
    title: "Urban Planning Data Analysis",
    description: "Analyzing traffic flow data to propose improvements for city intersections near the university campus.",
    faculty: "Architecture",
    status: "Completed",
    deadline: "2025-03-10",
    spots: 5,
    taken: 5,
    tags: ["Data Analysis", "GIS", "Urban Design"]
  }
];

export const mockApplications = [
  {
    id: 101,
    projectTitle: "AI-Powered Chatbot for Campus Support",
    studentName: "Alice Johnson",
    date: "2025-03-01",
    status: "Pending", // yellow
  },
  {
    id: 102,
    projectTitle: "Smart Greenhouse Monitoring System",
    studentName: "Bob Smith",
    date: "2025-02-28",
    status: "Approved", // green
  },
  {
    id: 103,
    projectTitle: "Digital Marketing Strategy",
    studentName: "Charlie Brown",
    date: "2025-02-25",
    status: "Rejected", // red
  }
];

export const mockStats = {
  totalStudents: 1250,
  totalProjects: 85,
  activeProjects: 42,
  completedProjects: 30,
  placementRate: 88
};

export const faculties = [
  "Computer Science",
  "Engineering",
  "Business & Economics",
  "Arts & Humanities",
  "Medicine",
  "Law",
  "Architecture"
];
