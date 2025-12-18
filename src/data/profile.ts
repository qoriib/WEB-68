import type { Profile } from "@/data/types";

export const profile: Profile = {
  name: "Nama Mahasiswa",
  headline: "Mahasiswa Informatika | Frontend Developer",
  summary:
    "Saya membangun aplikasi web yang cepat, rapi, dan mudah digunakan. Fokus pada UI yang bersih, performa, dan pengalaman pengguna.",
  aboutShort:
    "Saya adalah mahasiswa yang tertarik pada pengembangan web modern. Saya senang mengubah kebutuhan menjadi produk yang bisa digunakan, dengan pendekatan yang terstruktur: mulai dari memahami masalah, merancang UI, hingga implementasi dan pengujian.",
  aboutLong: [
    "Saya adalah mahasiswa yang tertarik pada pengembangan web modern. Saya fokus membangun antarmuka yang bersih, konsisten, dan mudah dipakai.",
    "Dalam project, saya mengutamakan struktur kode yang rapi, komponen reusable, dan pengalaman pengguna yang baik. Saya juga terbiasa bekerja dengan Git dan kolaborasi tim.",
    "Saat ini saya terbuka untuk kesempatan magang, proyek freelance, atau kolaborasi akademik." 
  ],
  location: "Kota, Indonesia",
  focus: "Web Development",
  email: "nama@email.com",
  topSkills: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "Git"],
  links: {
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
    email: "mailto:nama@email.com",
    cv: "/CV-Nama.pdf"
  }
};
