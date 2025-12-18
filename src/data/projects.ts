import type { Project, ProjectType } from "@/data/types";

export const projects: Project[] = [
  {
    id: "p1",
    slug: "sistem-informasi-perpustakaan",
    title: "Sistem Informasi Perpustakaan",
    type: "Academic",
    shortDescription: "Aplikasi web untuk katalog buku, peminjaman, dan laporan sederhana.",
    period: "2025",
    role: "Fullstack Developer",
    team: "Solo",
    techStack: ["Next.js", "TypeScript", "PostgreSQL"],
    gallery: ["/projects/perpus-1.png", "/projects/perpus-2.png"],
    problem: "Pencatatan peminjaman masih manual dan sulit dilacak.",
    solution:
      "Membangun sistem terpusat untuk mengelola katalog, transaksi peminjaman/pengembalian, dan ringkasan laporan.",
    features: [
      "Autentikasi dasar dan role admin/user",
      "CRUD buku dan anggota",
      "Transaksi peminjaman/pengembalian",
      "Laporan ringkas peminjaman"
    ],
    contribution: [
      "Merancang struktur data dan flow transaksi",
      "Membangun halaman dashboard dan form",
      "Menerapkan validasi input dan state management sederhana"
    ],
    challenges: [
      "Menjaga konsistensi data saat transaksi",
      "Mengoptimalkan struktur komponen UI agar reusable"
    ],
    outcome: [
      "Data peminjaman terdokumentasi rapi",
      "Proses input lebih cepat dan mudah dicek"
    ],
    links: {
      liveDemo: "https://example.com",
      repo: "https://github.com/username/perpustakaan"
    },
    featured: true
  },
  {
    id: "p2",
    slug: "dashboard-ukm",
    title: "Dashboard UKM Kampus",
    type: "Personal",
    shortDescription:
      "Dashboard untuk mengelola program kerja, anggota, dan pengumuman kegiatan.",
    period: "2025",
    role: "Frontend Developer",
    team: "Team of 3",
    techStack: ["React", "TypeScript", "Tailwind CSS"],
    gallery: ["/projects/ukm-1.png"],
    problem: "Informasi kegiatan UKM tersebar dan tidak terstruktur.",
    solution: "Membuat dashboard yang memusatkan pengumuman dan manajemen data.",
    features: [
      "List dan detail kegiatan",
      "Manajemen anggota (UI)",
      "Pengumuman dan agenda",
      "Mode gelap/terang"
    ],
    contribution: [
      "Mendesain layout dan komponen card",
      "Membangun halaman list/detail",
      "Menerapkan filter dan pencarian sederhana"
    ],
    challenges: ["Menyusun UI agar tetap rapi di mobile"],
    outcome: ["Navigasi informasi kegiatan lebih jelas"],
    links: {
      repo: "https://github.com/username/dashboard-ukm"
    },
    featured: true
  },
  {
    id: "p3",
    slug: "landing-page-freelance",
    title: "Landing Page Jasa Freelance",
    type: "Client",
    shortDescription:
      "Landing page responsif untuk menampilkan layanan, paket harga, dan kontak.",
    period: "2024",
    role: "Frontend Developer",
    team: "Solo",
    techStack: ["Next.js", "Tailwind CSS"],
    gallery: ["/projects/freelance-1.png"],
    problem: "Client membutuhkan halaman promosi yang cepat dan mudah dihubungi.",
    solution: "Membangun landing page dengan CTA jelas, section layanan, dan form kontak.",
    features: [
      "Section layanan dan paket",
      "CTA sticky",
      "Form kontak dengan validasi",
      "Optimasi performa dasar"
    ],
    contribution: [
      "Implementasi layout dan section",
      "Optimasi responsiveness",
      "Validasi form di sisi frontend"
    ],
    challenges: ["Menjaga konsistensi spacing dan typography"],
    outcome: ["Halaman lebih profesional dan mudah dipahami"],
    links: {
      liveDemo: "https://example.com"
    }
  }
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).slice(0, 6);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectTypes(): (ProjectType | "All")[] {
  const types = Array.from(new Set(projects.map((p) => p.type)));
  return ["All", ...types];
}
