import { Publication, Project } from './types';

export const RESEARCH_PILLARS = [
  {
    title: "4IR & Digital Transformation",
    description: "Analyzing the impact of the Fourth Industrial Revolution on organizational structures and society.",
    icon: "Cpu"
  },
  {
    title: "ICTs for NEETs",
    description: "Developing frameworks and interventions for Youth Not in Education, Employment, or Training using digital solutions.",
    icon: "Users"
  },
  {
    title: "Information Systems Strategy",
    description: "Aligning technology initiatives with academic and industrial development goals.",
    icon: "Network"
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: "1",
    title: "A Framework for 4IR Readiness in Emerging Economies",
    year: 2024,
    authors: "Matli, W., et al.",
    venue: "International Journal of Information Systems",
    type: "Journal"
  },
  {
    id: "2",
    title: "The Role of ICT in Empowing NEETs in South Africa",
    year: 2023,
    authors: "Matli, W.",
    venue: "Journal of ICT Development",
    type: "Journal"
  },
  {
    id: "3",
    title: "Sociotechnical Systems in the Age of AI",
    year: 2023,
    authors: "Matli, W., Smith, J.",
    venue: "4IR World Congress",
    type: "Conference"
  }
];

export const CURRENT_PROJECTS: Project[] = [
  {
    id: "p1",
    title: "Digital Literacy for Marginalized Communities",
    description: "An international consortium project developing localized curriculum for basic digital skills.",
    status: "Open",
    tags: ["ICT4D", "NEETs", "Collaboration"]
  },
  {
    id: "p2",
    title: "4IR Impact Assessment Model",
    description: "Building a diagnostic tool for SMEs to evaluate their digital maturity.",
    status: "Internal",
    tags: ["4IR", "SME", "Data Analytics"]
  },
  {
    id: "p3",
    title: "Remote Work Dynamics in Post-Pandemic Environments",
    description: "Studying the shift in organizational culture due to hybrid work models.",
    status: "Open",
    tags: ["IS Strategy", "Hybrid Work"]
  }
];
