import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Java } from "@/components/ui/svgs/java";

export const DATA = {
  name: "Muhammad Abdulgefar",
  initials: "MA",
  url: "https://muhammadabdulgefar.vercel.app",
  location: "Dire-Dawa, Ethiopia",
  locationLink: "https://www.google.com/maps/place/dire+dawa",
  description:
    "Software Engineering student at Dire Dawa University. I love building solutions that solve real-world problems and connecting communities through technology.",
  summary:
    "I'm a passionate Software Engineering student at [Dire Dawa University](/#education) with a strong foundation in both frontend and backend development. Currently serving as [Chief Information Officer at rFIR Institution](/#work), where I lead technical initiatives and digital transformation. I've completed certifications in [Frontend Development from Udacity](/#education) and [Security from HTB Academy](/#education). I'm passionate about building solutions that solve real-world problems, from queue management systems for government offices to local service connectivity platforms.",
  avatarUrl: "/personal-image.png",
  skills: [
    { name: "HTML", icon: null },
    { name: "CSS", icon: null },
    { name: "JavaScript", icon: null },
    { name: "Java", icon: Java },
    { name: "Python", icon: Python },
    { name: "C", icon: null },
    { name: "C++", icon: null },
    { name: "Dart", icon: null },
    { name: "Flutter", icon: null },
    { name: "Node.js", icon: Nodejs },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "muheman6695@gmail.com",
    tel: "+251916006695",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Algo-chan",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://linkedin.com/in/muhammadabdulgefar",
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:muheman6695@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "rFIR Institution",
      href: "#",
      badges: [],
      location: "Dire-Dawa, Ethiopia",
      title: "Chief Information Officer",
      logoUrl: "/rfir.jpg",
      start: "2024",
      end: "Present",
      description:
        "Leading technical initiatives and digital transformation strategies. Overseeing IT infrastructure, software development projects, and technical team coordination. Implementing modern solutions to improve institutional efficiency and service delivery.",
    },
  ],
  education: [
    {
      school: "Dire Dawa University",
      href: "https://ddu.edu.et",
      degree: "Bachelor's Degree in Software Engineering",
      logoUrl: "/ddu.jpg",
      start: "2023",
      end: "2027",
    },
    {
      school: "Udacity",
      href: "https://udacity.com",
      degree: "Frontend Development Professional Certificate",
      logoUrl: "/udacity.png",
      start: "2024",
      end: "2024",
    },
    {
      school: "HTB Academy",
      href: "https://academy.hackthebox.com",
      degree: "Security Certification",
      logoUrl: "/htb.jpg",
      start: "2024",
      end: "2024",
    },
  ],
  projects: [
    {
      title: "Queue Management System",
      href: "https://queu-system.vercel.app",
      dates: "2024",
      active: true,
      description:
        "A web application that minimizes physical queues in front of government offices. The system allows citizens to book appointments remotely, receive notifications, and track their queue position in real-time, significantly reducing wait times and improving service efficiency.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js",
        "Python",
      ],
      links: [
        {
          type: "Website",
          href: "https://queu-system.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Algo-chan/Queu-System.git",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "miniBismillah Trading Center",
      href: "https://mini-bismillah-trading-center-ls.vercel.app",
      dates: "2024",
      active: true,
      description:
        "A mini-shop market platform for managing products, sales, and inventory. A complete e-commerce solution for small businesses to manage their online presence and transactions efficiently.",
      technologies: [
        "HTML",
        "CSS",
        "JavaScript",
        "Node.js",
      ],
      links: [
        {
          type: "Website",
          href: "https://mini-bismillah-trading-center-ls.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Algo-chan/miniBismillah.git",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Local Service Connector",
      href: "https://github.com/Algo-chan/Lazarus-Group.git",
      dates: "2024",
      active: true,
      description:
        "A mobile platform that connects service providers with service seekers locally. Users can find local professionals (plumbers, electricians, tutors, etc.) in their area, view ratings, and book services directly through their phone. Built to empower local communities and support small businesses.",
      technologies: [
        "Dart",
        "Flutter",
        "Firebase",
      ],
      links: [
        {
          type: "Website",
          href: "https://github.com/Algo-chan/Lazarus-Group.git",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Algo-chan/Lazarus-Group.git",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
  ],
  hackathons: [] as Array<{
    title: string;
    dates: string;
    location: string;
    description: string;
    image?: string;
    win?: string;
    mlh?: string;
    icon?: string;
    links: Array<{
      title: string;
      icon: React.ReactNode;
      href: string;
    }>;
  }>,
};

export type ResumeData = typeof DATA;
