import type { ResumeData } from "@/lib/types";

export const RESUME_DATA: ResumeData = {
  name: "Amol Jha",
  initials: "AJ",
  location: "San Francisco Bay Area, CA",
  locationLink: "https://www.google.com/maps/place/San%20Francisco",
  about: "Software Engineer building distributed systems and agent infrastructure.",
  summary:
    "Hi, I'm Amol. I'm a software engineer with 6+ years of experience designing and building high-performance, large-scale distributed systems and agent infrastructure. I'm interested in systems engineering, open-source software and startups.",
  avatarUrl: "https://avatars.githubusercontent.com/u/18339093?v=4",
  personalWebsiteUrl: "https://amoljha.com",
  blogUrl: "https://amoljha.com",
  contact: {
    email: "mail@amoljha.com",
    tel: "+1-(765)-772-6884",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/amoljha",
        icon: "github",
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/amoljha/",
        icon: "linkedin",
      },
      {
        name: "X",
        url: "https://x.com/amolj_",
        icon: "x",
      },
      {
        name: "Bluesky",
        url: "https://bsky.app/profile/amoljha.com",
        icon: "bluesky",
      },
    ],
  },
  education: [
    {
      school: "Purdue University",
      degree: "Bachelor's Degree in Computer Science Honors",
      start: "Aug 2016",
      end: "Dec 2019",
    },
  ],
  work: [
    {
      company: "Salesforce",
      link: "https://www.salesforce.com/",
      badges: ["Distributed Systems", "Network Infrastructure", "Agent Infrastructure"],
      title: "Senior Software Engineer",
      start: "Aug 2023",
      end: null,
      description:
        "Building Salesforce’s service mesh and agent infrastructure on Istio and Envoy, managing traffic routing and reliability for large-scale internal services.",
      highlights: [
        "7.5M active connections, 23.5k TCP connections/sec, 270 Gbps (~21.6 Million packets/sec)",
        "Built the central Kubernetes control plane for managing ingress configuration. Designed a declarative, CRD-based API for self-service provisioning, used across hundreds of engineering teams",
        "Designed and built the networking layer for agent sandboxes. Reduced gateway heap usage by 65% and median first-request latency for new sandboxes by up to 70%",
        "Led development of a multicluster reconciliation framework for Kubernetes with distributed reconciliation loops, per-cluster fault isolation and automatic recovery from partial failures"
      ],
    },
    {
      company: "Salesforce",
      link: "https://www.salesforce.com/",
      badges: ["Distributed Storage"],
      title: "Software Engineer",
      start: "May 2021",
      end: "Aug 2023",
      description:
        "Worked on Salesforce’s distributed storage and CMS platform, building large-scale content delivery and storage systems for high-throughput customer workloads.",
      highlights: [
        "Built an erasure-coded object storage pipeline for large files, distributing fragments across nodes and reconstructing data on demand for efficient and fault-tolerant storage",
        "Built a blob delivery system handling ~3M requests/min",
        "Designed a distributed orchestration scheduler for workflow coordination (~300 ms latency)",
        "Improved Files Storage APIs to 99.99% availability and reduced latency by up to 84x through performance optimizations",
      ],
    },
    {
      company: "Salesforce",
      link: "https://www.salesforce.com/",
      badges: ["Content Delivery", "Observability"],
      title: "Associate Software Engineer",
      start: "Jan 2020",
      end: "May 2021",
      description:
        "Worked within Salesforce’s distributed CMS and storage platform, contributing to content delivery features and platform reliability improvements.",
      highlights: [
        "Implemented CDN-backed media delivery for high-scale content distribution",
        "Shipped CMS platform features enabling content publication workflows across multiple endpoints",
        "Improved observability and alerting across CMS services, enabling faster incident detection and improved operational reliability",
        "Enhanced application security through mitigations against XSS and SQL injection vulnerabilities",
      ],
    },
  ],
  skills: [
    "Go",
    "Rust",
    "C/C++",
    "Java",
    "Kubernetes",
    "Envoy",
    "Istio",
    "Distributed Systems",
    "Computer Networking",
    "Storage Systems",
  ],
  projects: [
    {
      title: "Ramulus",
      techStack: ["Go", "Databases", "Storage Systems", "In Design"],
      description: "A small, distributed key-value store that aims to be an embeddable coordination database for control planes.",
      link: {
        label: "Ramulus",
        href: "https://github.com/amoljha/ramulus",
      },
    },
  ],
} as const;
