export const siteConfig = {
  name: "MJ Forces Academy",
  shortName: "MJ Forces",
  tagline: "Disciplined Preparation for Pakistan Armed Forces & ISSB",
  description:
    "MJ Forces Academy in Karak, Khyber Pakhtunkhwa provides structured, free online test series, initial test preparation, and ISSB guidance for Pakistan Army, Pakistan Navy, and Pakistan Air Force.",
  location: "Karak, Khyber Pakhtunkhwa, Pakistan",
  address: "Main Bannu Road, Karak, Khyber Pakhtunkhwa", // TODO: verify exact street address with owner
  phone: "+92 333 6332017",
  phoneHref: "tel:+923336332017",
  whatsapp: "https://wa.me/923336332017",
  whatsappChannel: "https://wa.me/923336332017", // TODO: replace with official WhatsApp Channel invite link if separate
  email: "Muhammadjehanzeb432@gmail.com",
  youtube: "https://www.youtube.com/@MuhammadJehanzeb-ng9zf",
  url: "https://mjforcesacademy.vercel.app", // TODO: update to final custom domain when deployed
  logo: "/brand/logo.svg",
  disclaimer:
    "Independent educational and test-preparation platform. Not affiliated with the Pakistan Armed Forces or ISSB.",
  stats: [
    { label: "Students Guided", value: "5,000+" }, // TODO: verify actual count
    { label: "Practice MCQs", value: "270+" },
    { label: "Test Topics", value: "27" },
    { label: "Forces Courses", value: "20" },
  ],
  social: [
    {
      name: "YouTube",
      href: "https://www.youtube.com/@MuhammadJehanzeb-ng9zf",
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/923336332017",
    },
  ],
} as const;

