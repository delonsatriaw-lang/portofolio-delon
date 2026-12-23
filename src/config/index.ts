import type { SiteConfig, SiteContent } from "../types";

export const SITE_CONFIG: SiteConfig = {
  title: "Delon Satria Wongsodirejo — Tarumanagara University",
  author: "Delon Satria Wongsodirejo",
  description:
    "Information Systems student at Tarumanagara University, providing software testing, social media marketing, content marketing, and video editing services.",
  lang: "en",
  siteLogo: "/portrait.webp",
  navLinks: [
    { text: "Experience", href: "#experience" },
    { text: "Projects", href: "#projects" },
    { text: "About", href: "#about" },
  ],
  socialLinks: [
    { text: "Instagram", href: "https://www.instagram.com/delonsw/" },
    { text: "LinkedIn", href: "https://www.linkedin.com/in/delon-satria-wongsodirejo-8bb064390/" },
    { text: "Github", href: "https://github.com/delonsatriaw-lang" },
  ],
  socialImage: "/zen-og.png",
  canonicalURL: "https://astro-zen.vercel.app",
};

export const SITE_CONTENT: SiteContent = {
  hero: {
    name: "Delon Satria Wongsodirejo",
    specialty: "Tarumanagara University",
    summary:
      "I’m an Information Systems student at Tarumanagara University. I provide software testing, social media marketing, content marketing, and video editing services. I test websites and applications to find bugs and improve the user experience, plan and create social media content that helps brands reach their audience, and edit video footage with transitions and effects for a polished final result.",
    email: "delonsatriaw@gmail.com",
  },
  experience: [
    {
      company: "PT Wide Technologies Indonesia",
      position: "Software Engineer (Internship)",
      startDate: "February 2026",
      endDate: "August 2026",
      summary:
        "I was an intern at PT Wide Technologies Indonesia, a technology company specializing in comprehensive banking and financial systems. In this role, I actively supported the team in delivering secure, efficient, and innovative digital banking solutions. This opportunity has significantly broadened my understanding of the fintech industry and enterprise-level system operations.",
    },
    {
      company: "Dewan Perwakilan Mahasiswa FTI",
      position: "Public Relation Member",
      startDate: "July 2024",
      endDate: "July 2025",
      summary: [
        "Managed and maintained communication between the student body and the Faculty of Information Technology through social media platforms.",
        "Created and edited digital design materials for organizational events and announcements.",
        "Collaborated with other departments to coordinate faculty events and student engagement programs.",
        "Assisted in developing creative content strategies to enhance the organization’s online presence.",
      ],
    },
    {
      company: "Dewan Perwakilan Mahasiswa FTI",
      position: "Several Work Program Divisions",
      startDate: "July 2024",
      endDate: "July 2025",
      summary: [
        "Legislative Training (leadership training) - as a participant.",
        "Forlema (student organization forum) - as part of publication and documentation.",
        "Rakerma (student work meeting) - as equipment division.",
        "FTI Open House (opening party for faculty) - as part of publication and documentation.",
        "Legislative Training (leadership training) - as part of publication and documentation.",
        "Forkam (student communication forum) - as a treasurer.",
        "Studi Banding (come to another campus) - as publication and documentation’s coordinator.",
      ],
    },
  ],
  projects: [
    {
      name: "Menulis Esai",
      summary: "Masuk dalam 10 karya esai terfavorit se Jabodetabek.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/Sertifikat-Esai.jpeg",
    },
    {
      name: "Proker Legislative Training",
      summary: "Menjadi anggota divisi publikasi dan dokumentasi.",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/Legislative-Training.png",
    },
    {
      name: "Membuat Aplikasi Reservasi",
      summary: "Membuat projek aplikasi reservasi layanan dan produk API kecantikan",
      linkPreview: "/",
      linkSource: "https://github.com/immois/astro-zen",
      image: "/clone-ig.png",
    },
  ],
  about: {
    description: `
      Delon Satria Wongsodirejo is an Information Systems student at Tarumanagara University with a strong focus on data analytics, application development, and information technology. He enjoys learning new things, especially those related to data processing, information visualization, and the use of technology to support decision-making. 

      Delon is actively developing his skills in programming, database management, and project management. Motivated and adaptable, he is eager to continue learning and contributing to the evolving world of technology.
    `,
    image: "/portrait.webp",
  },
};

// #5755ff
