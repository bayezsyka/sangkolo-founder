import type { Metadata } from "next";
import type { DataFounder } from "./founder";

export const URL_SITUS = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://founder.sangkolo.com"
).replace(/\/$/, "");

export const URL_PERUSAHAAN = "https://sangkolo.com";
export const URL_FOUNDER_PERUSAHAAN = "https://sangkolo.com/founder";

export function buatMetadataFounder(data: DataFounder): Metadata {
  const nama = data.profile.full_name;
  const judul = `${nama} — Pendiri PT Sangkolo Mitra Teknologi`;
  const deskripsi = data.profile.bio_id || data.profile.headline_id;
  const gambar = data.profile.avatar_url.startsWith("http")
    ? data.profile.avatar_url
    : `${URL_SITUS}${data.profile.avatar_url}`;

  return {
    metadataBase: new URL(URL_SITUS),
    title: judul,
    description: deskripsi,
    keywords: [
      "A. Faidhullah Farros Basykailakh",
      "Faidhullah Farros",
      "Farros Basykailakh",
      "Founder Sangkolo",
      "Pendiri PT Sangkolo Mitra Teknologi",
      "Software Engineer Indonesia",
      "Teknik Komputer Undip",
      "Brebes",
      "Jawa Tengah",
    ],
    authors: [{ name: nama, url: URL_SITUS }],
    creator: nama,
    alternates: {
      canonical: URL_SITUS,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    openGraph: {
      type: "profile",
      locale: "id_ID",
      url: URL_SITUS,
      title: judul,
      description: deskripsi,
      siteName: nama,
      firstName: "A. Faidhullah Farros",
      lastName: "Basykailakh",
      username: "bayezsyka",
      images: [
        {
          url: gambar,
          width: 1200,
          height: 800,
          alt: nama,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: judul,
      description: deskripsi,
      images: [gambar],
    },
  };
}

export function buatJsonLdFounder(data: DataFounder) {
  const { profile, social_posts } = data;
  const gambar = profile.avatar_url.startsWith("http")
    ? profile.avatar_url
    : `${URL_SITUS}${profile.avatar_url}`;
  const teleponDigit = profile.phone.replace(/[^0-9]/g, "");
  const teleponInternasional = teleponDigit.startsWith("0")
    ? `+62${teleponDigit.slice(1)}`
    : teleponDigit.startsWith("62")
      ? `+${teleponDigit}`
      : `+62${teleponDigit}`;

  const personId = `${URL_SITUS}/#person`;
  const websiteId = `${URL_SITUS}/#website`;
  const profilePageId = `${URL_SITUS}/#profilepage`;
  const orgId = `${URL_PERUSAHAAN}/#organization`;

  const graph: Record<string, unknown>[] = [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: URL_SITUS,
      name: profile.full_name,
      inLanguage: "id-ID",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": profilePageId,
      url: URL_SITUS,
      name: `${profile.full_name} — Profil Profesional & Portofolio Teknologi`,
      description: profile.bio_id,
      inLanguage: "id-ID",
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
      breadcrumb: {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "PT Sangkolo Mitra Teknologi",
            item: URL_PERUSAHAAN,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: profile.full_name,
            item: URL_SITUS,
          },
        ],
      },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: profile.full_name,
      givenName: "Faidhullah Farros",
      familyName: "Basykailakh",
      alternateName: [
        "Farros",
        "Farros Basykailakh",
        "A. Faidhullah Farros",
        "A Faidhullah Farros Basykailakh",
        "bayezsyka",
      ],
      jobTitle: "Pendiri & Direktur",
      description: profile.bio_id,
      image: gambar,
      url: URL_SITUS,
      mainEntityOfPage: { "@id": profilePageId },
      email: profile.email,
      telephone: teleponInternasional,
      address: {
        "@type": "PostalAddress",
        addressLocality: profile.birth_place || "Brebes",
        addressRegion: "Jawa Tengah",
        addressCountry: "ID",
      },
      worksFor: {
        "@type": "Organization",
        "@id": orgId,
        name: "PT Sangkolo Mitra Teknologi",
        url: URL_PERUSAHAAN,
      },
      founderOf: {
        "@type": "Organization",
        "@id": orgId,
        name: "PT Sangkolo Mitra Teknologi",
        url: URL_PERUSAHAAN,
      },
      sameAs: [
        URL_FOUNDER_PERUSAHAAN,
        profile.linkedin_url,
        profile.github_url,
        "https://www.instagram.com/basykailakh",
      ].filter(Boolean),
      alumniOf: [
        {
          "@type": "EducationalOrganization",
          name: "Universitas Diponegoro",
          url: "https://www.undip.ac.id/",
        },
        {
          "@type": "EducationalOrganization",
          name: "Universitas Bima Sakapenta",
        },
      ],
      knowsAbout: [
        "Software Engineering",
        "Full-Stack Development",
        "Enterprise Resource Planning (ERP)",
        "Cloud & Server Infrastructure",
        "Internet of Things (IoT)",
        "Computer Vision & Machine Learning",
        "Technology Entrepreneurship",
      ],
      award: ["Juara 1 Kompetisi Penulisan Opini Nasional (Pers Semata, 2025)"],
    },
  ];

  for (const post of social_posts) {
    graph.push({
      "@type": "SocialMediaPosting",
      "@id": `${post.instagram_url.replace(/\/$/, "")}/#posting`,
      headline:
        post.role_id || post.company_or_event_name_id || profile.full_name,
      articleBody:
        post.summary_id || post.role_id || post.company_or_event_name_id,
      datePublished: post.start_date || undefined,
      url: post.instagram_url,
      inLanguage: "id-ID",
      author: { "@id": personId },
      isPartOf: { "@id": profilePageId },
    });
  }

  return {
    "@context": "https://schema.org",
    "@graph": graph,
  };
}
