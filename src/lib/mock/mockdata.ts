import { BarChart3, Users, Layers, FileText, BookOpen, BookOpenText, FileQuestionMark } from "lucide-react";

export const mockUsers = [
  {
    id: "u1",
    name: "Amit Sharma",
    email: "amit@gmail.com",
    phone: "9876543210",
    registeredAt: "2024-01-10",
    attempts: 3,
    avgScore: 67,
  },
  {
    id: "u2",
    name: "Priya Verma",
    email: "priya@gmail.com",
    phone: "9876512345",
    registeredAt: "2024-02-02",
    attempts: 5,
    avgScore: 74,
  },
  {
    id: "u3",
    name: "Rohan Singh",
    email: "rohan@gmail.com",
    phone: "8765432190",
    registeredAt: "2023-12-12",
    attempts: 1,
    avgScore: 42,
  },
];


export const mockTests = [
  {
    id: "t1",
    userId: "u1",
    username: "Amit Sharma",
    email: "amit@gmail.com",
    score: 72,
    total: 120,
    createdAt: "2024-02-20",
    questions: [
      {
        passage: "This is a passage about law and rights...",
        question: "Who is the Chief Justice of India?",
        options: ["NV Ramana", "DY Chandrachud", "SA Bobde", "Ranjan Gogoi"],
        correctOption: 1,
        selectedOption: 0,
      },
      {
        passage: "",
        question: "Article 21 deals with?",
        options: ["Equality", "Education", "Life & Liberty", "Property"],
        correctOption: 2,
        selectedOption: 2,
      },
    ],
  },
  {
    id: "t2",
    userId: "u3",
    username: "Zorawar Singh",
    email: "zorawar@gmail.com",
    score: 88,
    total: 120,
    createdAt: "2024-01-22",
    questions: [],
  },
];


export const navMockData = {
  user: {
    name: "Admin User",
    email: "admin@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  
  navMain: [
    {
      title: "Dashboard",
      url: "/admin",
      icon: BarChart3,
    },
     {
      title: "Subjects",
      url: "/admin/subjects",
      icon: BookOpenText,
    },

    {
      title: "Users",
      url: "/admin/users",
      icon: Users,
    },

    {
      title: "Tests",
      url: "/admin/tests",
      icon: FileText,
    },

    {
      title: "Questions",
      url: "/admin/questions",
      icon: FileQuestionMark,
    },
  ],

};
