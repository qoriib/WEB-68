import type { Experience } from "@/data/types";

export const experiences: Experience[] = [
  {
    id: "exp-1",
    title: "Asisten Praktikum",
    org: "Laboratorium / Mata Kuliah",
    period: "2025",
    location: "Kampus",
    highlights: [
      "Membantu mahasiswa memahami konsep dasar pemrograman dan praktik implementasi.",
      "Mereview tugas dan memberikan feedback perbaikan kode.",
      "Berkoordinasi dengan dosen/asisten lain untuk materi dan penilaian."
    ]
  },
  {
    id: "exp-2",
    title: "Project Tim (Academic)",
    org: "Capstone / Project Mata Kuliah",
    period: "2024 - 2025",
    highlights: [
      "Membangun UI, integrasi API, dan membuat komponen reusable.",
      "Mengelola repository Git dan alur kerja kolaborasi.",
      "Menyusun dokumentasi penggunaan aplikasi."
    ]
  }
];
