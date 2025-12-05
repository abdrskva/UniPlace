import { z } from "zod";

// --- Types ---

export type Role = "student" | "teacher" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  faculty: string;
  avatar?: string;
  bio?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  group: string; // Renamed from faculty
  status: "Open" | "In Progress" | "Completed";
  deadline: string;
  spots: number;
  taken: number;
  tags: string[];
  teacherId: string;
}

export interface Application {
  id: string;
  projectId: string;
  studentId: string;
  studentName: string;
  projectTitle: string;
  date: string;
  status: "Pending" | "Approved" | "Rejected";
}

export interface Deadline {
  id: string;
  title: string;
  date: string;
  status: "Upcoming" | "Overdue" | "On Track" | "Due Soon";
  projectId?: string;
}

export interface Message {
  id: string;
  conversationId: string;
  senderRole: Role;
  senderName: string;
  text: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  studentId: string;
  teacherId: string;
  studentName: string;
  teacherName: string;
  lastMessagePreview: string;
  lastUpdated: number;
}

// --- Initial Mock Data ---

const INITIAL_USER: User = {
  id: "u1",
  name: "Alex Morgan",
  email: "alex.morgan@uni.edu",
  role: "student",
  faculty: "Computer Science",
  bio: "Passionate about AI and Web Development.",
  avatar: "https://github.com/shadcn.png"
};

const INITIAL_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "AI-Powered Chatbot for Campus Support",
    description: "Developing a chatbot using NLP to assist students with common campus queries like schedules, locations, and events.",
    group: "CS-201",
    status: "Open",
    deadline: "2025-05-15",
    spots: 3,
    taken: 1,
    tags: ["AI", "Python", "NLP"],
    teacherId: "t1"
  },
  {
    id: "p2",
    title: "Smart Greenhouse Monitoring System",
    description: "IoT based system to monitor and control temperature, humidity, and soil moisture in the university greenhouse.",
    group: "ENG-301",
    status: "In Progress",
    deadline: "2025-04-20",
    spots: 4,
    taken: 4,
    tags: ["IoT", "Arduino", "Sensors"],
    teacherId: "t1"
  },
  {
    id: "p3",
    title: "Digital Marketing Strategy for Local NGO",
    description: "Creating and implementing a comprehensive digital marketing campaign for a partner NGO to increase awareness.",
    group: "BUS-102",
    status: "Open",
    deadline: "2025-06-01",
    spots: 2,
    taken: 0,
    tags: ["Marketing", "Social Media", "SEO"],
    teacherId: "t2"
  }
];

const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "a1",
    projectId: "p1",
    studentId: "u1",
    studentName: "Alex Morgan",
    projectTitle: "AI-Powered Chatbot for Campus Support",
    date: "2025-03-01",
    status: "Pending",
  },
  {
    id: "a2",
    projectId: "p2",
    studentId: "u2",
    studentName: "Bob Smith",
    projectTitle: "Smart Greenhouse Monitoring System",
    date: "2025-02-28",
    status: "Approved",
  }
];

const INITIAL_DEADLINES: Deadline[] = [
  { id: "d1", title: "Project Proposal Due", date: "2025-03-10", status: "Upcoming", projectId: "p1" },
  { id: "d2", title: "Weekly Report", date: "2025-03-07", status: "On Track", projectId: "p1" }
];

const INITIAL_CONVERSATIONS: Conversation[] = [
  {
    id: "c1",
    studentId: "u1",
    teacherId: "t1",
    studentName: "Alex Morgan",
    teacherName: "Prof. Alan Turing",
    lastMessagePreview: "When is the next meeting?",
    lastUpdated: Date.now() - 100000
  },
  {
    id: "c2",
    studentId: "u2",
    teacherId: "t1",
    studentName: "Bob Smith",
    teacherName: "Prof. Alan Turing",
    lastMessagePreview: "I submitted the report.",
    lastUpdated: Date.now() - 500000
  }
];

const INITIAL_MESSAGES: Message[] = [
  { id: "m1", conversationId: "c1", senderRole: "student", senderName: "Alex Morgan", text: "Hello Professor, I have a question about the project.", timestamp: Date.now() - 200000 },
  { id: "m2", conversationId: "c1", senderRole: "teacher", senderName: "Prof. Alan Turing", text: "Hi Alex, sure. What is it?", timestamp: Date.now() - 150000 },
  { id: "m3", conversationId: "c1", senderRole: "student", senderName: "Alex Morgan", text: "When is the next meeting?", timestamp: Date.now() - 100000 }
];

// --- Storage Helpers ---

const STORAGE_KEYS = {
  USER: "uniplace_user",
  PROJECTS: "uniplace_projects",
  APPLICATIONS: "uniplace_applications",
  DEADLINES: "uniplace_deadlines",
  CONVERSATIONS: "uniplace_conversations",
  MESSAGES: "uniplace_messages"
};

function get<T>(key: string, initial: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : initial;
  } catch (e) {
    return initial;
  }
}

function set<T>(key: string, value: T) {
  localStorage.setItem(key, JSON.stringify(value));
}

// --- API (Mock) ---

export const api = {
  // User
  getUser: () => get<User>(STORAGE_KEYS.USER, INITIAL_USER),
  updateUser: (user: User) => {
    // TODO: Replace with API call
    set(STORAGE_KEYS.USER, user);
    return user;
  },

  // Projects
  getProjects: () => get<Project[]>(STORAGE_KEYS.PROJECTS, INITIAL_PROJECTS),
  createProject: (project: Omit<Project, "id" | "taken">) => {
    // TODO: Replace with API call
    const projects = api.getProjects();
    const newProject: Project = {
      ...project,
      id: Math.random().toString(36).substr(2, 9),
      taken: 0
    };
    set(STORAGE_KEYS.PROJECTS, [newProject, ...projects]);
    return newProject;
  },
  updateProject: (id: string, updates: Partial<Project>) => {
    // TODO: Replace with API call
    const projects = api.getProjects();
    const updated = projects.map(p => p.id === id ? { ...p, ...updates } : p);
    set(STORAGE_KEYS.PROJECTS, updated);
    return updated.find(p => p.id === id);
  },
  deleteProject: (id: string) => {
    // TODO: Replace with API call
    const projects = api.getProjects();
    set(STORAGE_KEYS.PROJECTS, projects.filter(p => p.id !== id));
    
    // Cascade delete (hide applications)
    const apps = api.getApplications();
    set(STORAGE_KEYS.APPLICATIONS, apps.filter(a => a.projectId !== id));
    
    // Cascade delete deadlines
    const deadlines = api.getDeadlines();
    set(STORAGE_KEYS.DEADLINES, deadlines.filter(d => d.projectId !== id));
  },

  // Applications
  getApplications: () => get<Application[]>(STORAGE_KEYS.APPLICATIONS, INITIAL_APPLICATIONS),
  applyToProject: (projectId: string, studentId: string, studentName: string, projectTitle: string) => {
    // TODO: Replace with API call
    const apps = api.getApplications();
    const newApp: Application = {
      id: Math.random().toString(36).substr(2, 9),
      projectId,
      studentId,
      studentName,
      projectTitle,
      date: new Date().toISOString().split('T')[0],
      status: "Pending"
    };
    set(STORAGE_KEYS.APPLICATIONS, [newApp, ...apps]);
    
    // Increment taken spots immediately when applying (simplification as per requirement)
    const projects = api.getProjects();
    const project = projects.find(p => p.id === projectId);
    if (project) {
        api.updateProject(projectId, { taken: project.taken + 1 });
    }
    
    return newApp;
  },
  updateApplicationStatus: (id: string, status: Application["status"]) => {
    // TODO: Replace with API call
    const apps = api.getApplications();
    const updated = apps.map(a => a.id === id ? { ...a, status } : a);
    set(STORAGE_KEYS.APPLICATIONS, updated);
    
    // NOTE: We already incremented spots on application creation for this mock logic.
    // If we wanted to only increment on APPROVAL, we would move the logic here.
    // However, the user requirement said "When a student clicks Apply... Increase the filled spots counter".
    
    return updated.find(a => a.id === id);
  },

  // Deadlines
  getDeadlines: () => {
    const deadlines = get<Deadline[]>(STORAGE_KEYS.DEADLINES, INITIAL_DEADLINES);
    // Update status based on date
    return deadlines.map(d => {
       const deadlineDate = new Date(d.date);
       const today = new Date();
       today.setHours(0,0,0,0);
       
       const diffTime = deadlineDate.getTime() - today.getTime();
       const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)); 
       
       let status: Deadline["status"] = d.status;
       
       if (diffDays < 0) status = "Overdue";
       else if (diffDays <= 3) status = "Due Soon";
       else if (status === "Overdue" && diffDays >= 0) status = "Upcoming"; // Reset if date changed
       
       return { ...d, status };
    });
  },
  addDeadline: (deadline: Omit<Deadline, "id">) => {
     // TODO: Replace with API call
     const deadlines = api.getDeadlines();
     const newDeadline = { ...deadline, id: Math.random().toString(36).substr(2, 9) };
     set(STORAGE_KEYS.DEADLINES, [newDeadline, ...deadlines]);
     return newDeadline;
  },
  updateDeadline: (id: string, updates: Partial<Deadline>) => {
     // TODO: Replace with API call
     const deadlines = api.getDeadlines();
     const updated = deadlines.map(d => d.id === id ? { ...d, ...updates } : d);
     set(STORAGE_KEYS.DEADLINES, updated);
  },
  deleteDeadline: (id: string) => {
      // TODO: Replace with API call
      const deadlines = api.getDeadlines();
      set(STORAGE_KEYS.DEADLINES, deadlines.filter(d => d.id !== id));
  },

  // Chat
  getConversations: (role: Role) => {
     // Filter conversations where current user is participant (simulated)
     // For demo, we just return all mock conversations
     return get<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, INITIAL_CONVERSATIONS);
  },
  getMessages: (conversationId: string) => {
     const msgs = get<Message[]>(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES);
     return msgs.filter(m => m.conversationId === conversationId).sort((a, b) => a.timestamp - b.timestamp);
  },
  sendMessage: (conversationId: string, senderRole: Role, senderName: string, text: string) => {
     // TODO: Replace with API call
     const msgs = get<Message[]>(STORAGE_KEYS.MESSAGES, INITIAL_MESSAGES);
     const newMessage: Message = {
       id: Math.random().toString(36).substr(2, 9),
       conversationId,
       senderRole,
       senderName,
       text,
       timestamp: Date.now()
     };
     set(STORAGE_KEYS.MESSAGES, [...msgs, newMessage]);

     // Update conversation preview
     const convs = get<Conversation[]>(STORAGE_KEYS.CONVERSATIONS, INITIAL_CONVERSATIONS);
     const updatedConvs = convs.map(c => c.id === conversationId ? {
       ...c,
       lastMessagePreview: text,
       lastUpdated: Date.now()
     } : c);
     set(STORAGE_KEYS.CONVERSATIONS, updatedConvs);

     return newMessage;
  }
};
