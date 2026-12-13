import { cache } from "react";
import { bacaSertifikasi, type SertifikatFounder } from "./sertifikat-founder";

export interface KelompokKeahlian {
  name: string;
  name_en?: string | null;
  items: string[];
}

export interface ProfilFounder {
  full_name: string;
  birth_place?: string | null;
  birth_date?: string | null;
  email: string;
  phone: string;
  address?: string | null;
  linkedin_url: string;
  github_url: string;
  website_url: string;
  headline_id: string;
  headline_en: string;
  bio_id: string;
  bio_en: string;
  avatar_url: string;
  is_cv_enabled: boolean;
  technical_skills: KelompokKeahlian[];
}

export interface PendidikanFounder {
  id: number;
  level: string;
  institution: string;
  program_major?: string | null;
  start_year?: string | null;
  end_year?: string | null;
}

export interface PembaruanPengalaman {
  id: number;
  content?: string | null;
  content_id?: string | null;
  content_en?: string | null;
}

export interface PengalamanFounder {
  id: number;
  slug?: string | null;
  type?: "work" | "project" | "organization" | "committee" | null;
  role?: string | null;
  role_id?: string | null;
  role_en?: string | null;
  company_or_event_name?: string | null;
  company_or_event_name_id?: string | null;
  company_or_event_name_en?: string | null;
  umbrella_organization?: string | null;
  location?: string | null;
  start_date?: string | null;
  end_date?: string | null;
  summary_id?: string | null;
  summary_en?: string | null;
  updates?: PembaruanPengalaman[];
}

export interface DokumentasiSosial {
  id: number;
  slug?: string | null;
  role_id?: string | null;
  role_en?: string | null;
  company_or_event_name_id?: string | null;
  company_or_event_name_en?: string | null;
  location?: string | null;
  start_date?: string | null;
  summary_id?: string | null;
  summary_en?: string | null;
  instagram_url: string;
}

export interface DataFounder {
  profile: ProfilFounder;
  education: PendidikanFounder[];
  experiences: PengalamanFounder[];
  social_posts: DokumentasiSosial[];
  certifications: SertifikatFounder[];
  source_url?: string;
}

const DATA_CADANGAN_FOUNDER: DataFounder = {
  profile: {
    full_name: "A. Faidhullah Farros Basykailakh",
    birth_place: "Brebes",
    birth_date: "2005-12-13",
    email: "farrosy6@gmail.com",
    phone: "087721031021",
    address: "Jawa Tengah, Indonesia",
    linkedin_url: "https://www.linkedin.com/in/faidhullah-farros/",
    github_url: "https://github.com/bayezsyka",
    website_url: "https://sangkolo.com",
    headline_id:
      "Software Engineer · Pendiri & Direktur PT Sangkolo Mitra Teknologi · Peneliti AI & IoT Terapan",
    headline_en:
      "Software Engineer | Technology Entrepreneur | Applied AI & IoT Researcher",
    bio_id:
      "Mahasiswa Teknik Komputer dan Ilmu Hukum, software engineer, serta Pendiri & Direktur PT Sangkolo Mitra Teknologi. Berpengalaman dalam pengembangan perangkat lunak full-stack, enterprise resource planning (ERP), implementasi aplikasi web, dan pengelolaan infrastruktur digital. Memadukan keahlian teknis dengan pelibatan klien, manajemen proyek teknologi, serta riset terapan di bidang Artificial Intelligence (AI) dan Internet of Things (IoT). Telah menghasilkan solusi digital untuk bisnis, institusi pendidikan, organisasi masyarakat, dan pemerintah desa.",
    bio_en:
      "Computer Engineering and Law undergraduate, software engineer, and Founder & Director of PT Sangkolo Mitra Teknologi.",
    avatar_url: "/images/founder-2026.jpg",
    is_cv_enabled: true,
    technical_skills: [
      {
        name: "Pemrograman & Kerangka Kerja",
        items: [
          "PHP",
          "JavaScript",
          "TypeScript",
          "Laravel",
          "Next.js",
          "React",
          "Inertia.js",
          "Tailwind CSS",
        ],
      },
      {
        name: "Rekayasa Perangkat Lunak",
        items: [
          "Full-Stack Development",
          "REST API Integration",
          "ERP Systems",
          "Database Management",
          "Software Architecture",
        ],
      },
      {
        name: "Infrastruktur & DevOps",
        items: [
          "Linux",
          "Docker",
          "Proxmox VE",
          "Cloudflare Tunnel",
          "Git",
          "GitHub",
          "Application Deployment",
        ],
      },
      {
        name: "AI & Sistem Tertanam",
        items: [
          "Python",
          "ESP32",
          "ESP8266",
          "MQTT",
          "YOLO",
          "XGBoost",
          "Computer Vision",
          "Internet of Things",
        ],
      },
      {
        name: "Keahlian Profesional",
        items: [
          "Project Management",
          "Stakeholder Management",
          "Requirements Analysis",
          "Business Development",
          "Technical Documentation",
        ],
      },
    ],
  },
  education: [
    {
      id: 1,
      level: "S1 Teknik Komputer",
      institution: "Universitas Diponegoro",
      program_major: "Teknik Komputer",
      start_year: "2023",
      end_year: "now",
    },
    {
      id: 2,
      level: "S1 Ilmu Hukum",
      institution: "Universitas Bima Sakapenta",
      program_major: "Ilmu Hukum",
      start_year: "2025",
      end_year: "now",
    },
  ],
  experiences: [
    {
      id: 1,
      slug: "banyubiru-village-government-transparency-platform",
      type: "project",
      role_id: "Pimpinan Proyek",
      role_en: "Project Lead",
      company_or_event_name_id:
        "Pemerintah Desa Banyubiru — Platform Informasi Publik & Transparansi",
      company_or_event_name_en:
        "Banyubiru Village Government — Public Information & Transparency Platform",
      location: "Kabupaten Semarang",
      start_date: "2026-10-01",
      end_date: "now",
      summary_id:
        "- Menginisiasi kemitraan teknologi antara PT Sangkolo Mitra Teknologi dan Pemerintah Desa Banyubiru, Kabupaten Semarang.\n- Mengoordinasikan kebutuhan proyek, diskusi pemangku kepentingan, dan perencanaan teknis.\n- Memimpin pengembangan platform digital untuk keterbukaan informasi publik dan transparansi pemerintah desa.\n- Menuntaskan kerja sama secara formal melalui penandatanganan perjanjian kerja sama pada 30 Oktober 2026.",
    },
    {
      id: 2,
      slug: "founder-director-pt-sangkolo-mitra-teknologi",
      type: "work",
      role_id: "Pendiri & Direktur",
      role_en: "Founder & Director",
      company_or_event_name_id: "PT Sangkolo Mitra Teknologi",
      company_or_event_name_en: "PT Sangkolo Mitra Teknologi",
      location: "Jawa Tengah, Indonesia",
      start_date: "2026-09-01",
      end_date: "now",
      summary_id:
        "- Mendirikan dan memimpin perusahaan teknologi yang menyediakan rekayasa perangkat lunak, platform digital, dan solusi IT.\n- Menginisiasi dan mengelola kemitraan teknologi dengan klien institusional, termasuk Pemerintah Desa Banyubiru dan Ngopi Religi Rembang.\n- Memimpin analisis kebutuhan klien, perencanaan solusi, implementasi teknis, dan serah terima proyek.\n- Mengembangkan aplikasi manajemen bisnis internal untuk administrasi klien, manajemen proyek, dan penagihan.\n- Mengelola proposal proyek, negosiasi komersial, perjanjian kerja sama, dan komunikasi stakeholder.",
    },
    {
      id: 3,
      slug: "erp-developer-intern-pt-mitra-transformasi-digital",
      type: "work",
      role_id: "Magang Pengembang ERP",
      role_en: "ERP Developer Intern",
      company_or_event_name_id: "PT Mitra Transformasi Digital",
      company_or_event_name_en: "PT Mitra Transformasi Digital",
      location: "Remote",
      start_date: "2026-06-01",
      end_date: "2026-10-01",
      summary_id:
        "- Berkontribusi dalam pengembangan aplikasi ERP dan manajemen sumber daya manusia.\n- Mengimplementasikan manajemen catatan kerja pegawai (work-log) dan fitur pemesanan proyek.\n- Mendukung perancangan arsitektur aplikasi dan penerapan proses bisnis.",
    },
    {
      id: 4,
      slug: "lenterahati-islamic-boarding-school-web-platform",
      type: "project",
      role_id: "Pengembang Full-Stack",
      role_en: "Full-Stack Developer",
      company_or_event_name_id:
        "Pesantren Lenterahati — Platform Web Institusional",
      company_or_event_name_en:
        "Lenterahati Islamic Boarding School — Institutional Web Platform",
      location: "Indonesia",
      start_date: "2026-01-01",
      end_date: "2026-12-01",
      summary_id:
        "- Mengembangkan website institusional terpadu untuk berbagai jenjang pendidikan, dari TK hingga SMA.\n- Mengimplementasikan alur publikasi konten, profil institusi, galeri, dan informasi pendaftaran santri baru.\n- Melakukan migrasi data dari konten WordPress sebelumnya serta deployment aplikasi web.",
    },
    {
      id: 5,
      slug: "ngopi-religi-rembang-community-platform",
      type: "project",
      role_id: "Pimpinan Proyek & Pengembang",
      role_en: "Project Lead & Developer",
      company_or_event_name_id:
        "Ngopi Religi Rembang — Platform Digital Komunitas",
      company_or_event_name_en:
        "Ngopi Religi Rembang — Community Digital Platform",
      location: "Rembang",
      start_date: "2026-01-01",
      end_date: "2026-10-01",
      summary_id:
        "- Menginisiasi dan melaksanakan kolaborasi pengembangan website komunitas.\n- Mengembangkan fitur informasi digital dan pengelolaan konten untuk mendukung aktivitas komunitas.\n- Mengoordinasikan peluncuran dan serah terima platform bertepatan dengan perayaan milad ke-4 pada Oktober 2026.",
    },
    {
      id: 6,
      slug: "bsf-smart-rearing-system-ai-iot",
      type: "project",
      role_id: "Kontributor Riset & Embedded Systems",
      role_en: "Embedded Systems & Research Contributor",
      company_or_event_name_id:
        "BSF Smart Rearing System — Riset Terapan AI & IoT",
      company_or_event_name_en:
        "BSF Smart Rearing System — AI & IoT Research Project",
      location: "Semarang",
      start_date: "2026-01-01",
      end_date: "2026-12-01",
      summary_id:
        "- Berkontribusi dalam pengembangan sistem pembiakan dan pemantauan larva Black Soldier Fly otomatis.\n- Mengembangkan dan mengevaluasi fungsionalitas kontrol ventilasi dan monitoring lingkungan berbasis ESP32.\n- Menerapkan konsep embedded systems dan IoT dalam riset Computer Vision dan Machine Learning terpadu.",
    },
    {
      id: 7,
      slug: "it-support-specialist-pt-jaya-karya-kontruksi",
      type: "work",
      role_id: "Spesialis Dukungan IT",
      role_en: "IT Support Specialist",
      company_or_event_name_id: "PT Jaya Karya Kontruksi",
      company_or_event_name_en: "PT Jaya Karya Kontruksi",
      location: "Indonesia",
      start_date: "2025-01-01",
      end_date: "now",
      summary_id:
        "- Mengembangkan dan memelihara aplikasi web internal pendukung manajemen finansial dan operasional industri konstruksi.\n- Mengimplementasikan fungsionalitas manajemen kas, administrasi proyek, piutang, pelacakan pengiriman (surat jalan), dan administrasi pegawai.\n- Berkontribusi pada sistem absensi pegawai, payroll, dan pelaporan operasional.\n- Mendukung troubleshooting, deployment sistem, dan operasional infrastruktur IT.",
    },
    {
      id: 8,
      slug: "director-of-development-ponpes-al-anwar",
      type: "organization",
      role_id: "Direktur Pengembangan",
      role_en: "Director of Development",
      company_or_event_name_id: "Pondok Pesantren Al-Anwar Pakijangan",
      company_or_event_name_en: "Pondok Pesantren Al-Anwar Pakijangan",
      location: "Brebes",
      start_date: "2025-01-01",
      end_date: "2026-01-01",
      summary_id:
        "Berkontribusi pada pengembangan kelembagaan dan sistem digital.",
    },
    {
      id: 9,
      slug: "organizing-committee-chair-pkkmb-2024",
      type: "committee",
      role_id: "Ketua Pelaksana",
      role_en: "Organizing Committee Chair",
      company_or_event_name_id: "PKKMB 2024",
      company_or_event_name_en: "PKKMB 2024",
      location: "Semarang",
      start_date: "2024-08-01",
      end_date: "2024-09-01",
      summary_id: "Mengoordinasikan kegiatan orientasi mahasiswa.",
    },
    {
      id: 10,
      slug: "public-relations-coordinator-lkmm-pd-2024",
      type: "committee",
      role_id: "Koordinator Hubungan Masyarakat",
      role_en: "Public Relations Coordinator",
      company_or_event_name_id: "LKMM-PD 2024",
      company_or_event_name_en: "LKMM-PD 2024",
      location: "Semarang",
      start_date: "2024-06-01",
      end_date: "2024-07-01",
      summary_id:
        "Mengoordinasikan komunikasi organisasi dan kegiatan kehumasan.",
    },
    {
      id: 11,
      slug: "young-staff-himaskom-psdm-al-muharrik-hrd",
      type: "organization",
      role_id: "Staf Muda",
      role_en: "Young Staff Member",
      company_or_event_name_id: "PSDM HIMASKOM dan HRD Al-Muharrik",
      company_or_event_name_en: "HIMASKOM PSDM and Al-Muharrik HRD",
      location: "Semarang",
      start_date: "2024-01-01",
      end_date: "2025-01-01",
      summary_id:
        "Berpartisipasi dalam pengembangan organisasi mahasiswa dan kegiatan sumber daya manusia.",
    },
  ],
  social_posts: [],
  certifications: [],
  source_url: "https://sangkolo.com/founder",
};

export const ambilDataFounder = cache(async (): Promise<DataFounder> => {
  const cmsApi = "https://cms.sangkolo.com/api";
  const configuredApi = process.env.SANGKOLO_API_URL?.trim().replace(
    /\/+$/,
    "",
  );
  const apiUrl =
    process.env.VERCEL_ENV === "production" ||
    configuredApi === "https://sangkolo.com/api"
      ? cmsApi
      : configuredApi || cmsApi;

  try {
    const respons = await fetch(`${apiUrl.replace(/\/$/, "")}/founder`, {
      headers: { Accept: "application/json", "Cache-Control": "no-cache" },
      cache: "no-store",
      signal: AbortSignal.timeout(4000),
    });

    if (!respons.ok) {
      return DATA_CADANGAN_FOUNDER;
    }

    const json = (await respons.json()) as Partial<DataFounder>;
    if (!json?.profile?.full_name) {
      return DATA_CADANGAN_FOUNDER;
    }

    return {
      profile: json.profile,
      education: Array.isArray(json.education)
        ? json.education
        : DATA_CADANGAN_FOUNDER.education,
      experiences: Array.isArray(json.experiences)
        ? json.experiences
        : DATA_CADANGAN_FOUNDER.experiences,
      social_posts: Array.isArray(json.social_posts) ? json.social_posts : [],
      certifications: bacaSertifikasi(json.certifications),
      source_url: json.source_url ?? "https://sangkolo.com/founder",
    };
  } catch {
    return DATA_CADANGAN_FOUNDER;
  }
});

export function formatPeriode(
  startDate?: string | null,
  endDate?: string | null,
): string {
  if (!startDate) return "";

  const formatSatuTanggal = (nilai: string): string => {
    if (/^\d{4}$/.test(nilai.trim())) return nilai.trim();
    const tanggal = new Date(nilai);
    if (Number.isNaN(tanggal.getTime())) return nilai;
    return tanggal.toLocaleDateString("id-ID", {
      month: "short",
      year: "numeric",
    });
  };

  const awal = formatSatuTanggal(startDate);

  if (!endDate || endDate === "now") {
    return `${awal} — Sekarang`;
  }

  const tanggalAkhir = new Date(endDate);
  if (
    !/^\d{4}$/.test(endDate.trim()) &&
    !Number.isNaN(tanggalAkhir.getTime()) &&
    tanggalAkhir > new Date()
  ) {
    return `${awal} — Sekarang`;
  }

  return `${awal} — ${formatSatuTanggal(endDate)}`;
}

export function pecahBarisRingkasan(teks?: string | null): string[] {
  if (!teks) return [];
  return teks
    .split("\n")
    .map((baris) => baris.replace(/^\s*([0-9]+[.)]|[*•-])\s*/, "").trim())
    .filter(Boolean);
}

export function buatTautanWhatsapp(telepon: string): string {
  const digit = telepon.replace(/[^0-9]/g, "");
  if (digit.startsWith("0")) {
    return `https://wa.me/62${digit.slice(1)}`;
  }
  if (digit.startsWith("62")) {
    return `https://wa.me/${digit}`;
  }
  return `https://wa.me/62${digit}`;
}
