import type { Metadata } from "next";
import type { DataFounder, ProfilFounder } from "./founder";

export const URL_SITUS = new URL(
  "/",
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://founder.sangkolo.com",
).origin;
export const URL_KANONIS = `${URL_SITUS}/`;
export const URL_PERUSAHAAN = "https://sangkolo.com";
export const URL_FOUNDER_PERUSAHAAN = `${URL_PERUSAHAAN}/founder`;
export const ID_ORCID = "0009-0008-7682-0108";
export const URL_ORCID = `https://orcid.org/${ID_ORCID}`;
export const URL_GOOGLE_SCHOLAR = "https://scholar.google.co.id/citations?user=psyEfOkAAAAJ&hl=id&oi=ao";
export const URL_SEMANTIC_SCHOLAR = "https://www.semanticscholar.org/author/A.-F.-F.-Basykailakh/2589172992";
export const URL_IEEE_PENULIS =
  "https://ieeexplore.ieee.org/author/722538576321420";
export const URL_IEEE_DOKUMEN =
  "https://ieeexplore.ieee.org/document/11792422/";

export const NAMA_SINGKAT_FOUNDER = "Farros Basykailakh";
export const ICON_FOUNDER = [
  { src: "/images/logo-founder-192.png", sizes: "192x192", type: "image/png" },
  { src: "/images/logo-founder-512.png", sizes: "512x512", type: "image/png" },
] as const;
export const POTRET_FOUNDER = {
  src: "/images/potret-almamater.webp",
  width: 1000,
  height: 1197,
} as const;

const NAMA_PERUSAHAAN = "PT Sangkolo Mitra Teknologi";
const GAMBAR_BAGIKAN = {
  url: new URL("/images/logo-founder-og.jpg", URL_SITUS),
  width: 1200,
  height: 630,
  type: "image/jpeg",
};

function buatJudul(nama: string): string {
  return `${nama} | Pendiri Sangkolo`;
}

function buatDeskripsi(profil: ProfilFounder): string {
  const bio = profil.bio_id?.replace(/\s+/g, " ").trim();
  const pengantar = bio
    ? new Intl.Segmenter("id", { granularity: "sentence" })
        .segment(bio)
        .containing(0)
        ?.segment.trim()
    : undefined;
  const deskripsi =
    pengantar ||
    profil.headline_id?.replace(/\s+/g, " ").trim() ||
    `Profil ${profil.full_name}, pendiri ${NAMA_PERUSAHAAN}.`;

  return deskripsi.length > 165
    ? `${deskripsi.slice(0, 164).replace(/\s+\S*$/, "")}…`
    : deskripsi;
}

export function buatTautanSosial(profil: ProfilFounder) {
  return [
    { label: "ORCID", url: URL_ORCID },
    { label: "Google Scholar", url: URL_GOOGLE_SCHOLAR },
    { label: "Semantic Scholar", url: URL_SEMANTIC_SCHOLAR },
    { label: "IEEE Xplore", url: URL_IEEE_PENULIS },
    { label: "LinkedIn", url: profil.linkedin_url?.trim() },
    { label: "GitHub", url: profil.github_url?.trim() },
    { label: "Instagram", url: "https://www.instagram.com/basykailakh" },
  ].filter((tautan): tautan is { label: string; url: string } =>
    Boolean(tautan.url && /^https?:\/\//i.test(tautan.url)),
  );
}

export function buatMetadataFounder({ profile }: DataFounder): Metadata {
  const nama = profile.full_name;
  const judul = buatJudul(nama);
  const deskripsi = buatDeskripsi(profile);
  const gambar = { ...GAMBAR_BAGIKAN, alt: `Monogram ${nama}` };

  return {
    title: judul,
    description: deskripsi,
    authors: [{ name: nama, url: URL_KANONIS }],
    creator: nama,
    alternates: { canonical: URL_KANONIS },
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
      url: URL_KANONIS,
      title: judul,
      description: deskripsi,
      siteName: nama,
      images: [gambar],
    },
    twitter: {
      card: "summary_large_image",
      title: judul,
      description: deskripsi,
      images: [{ url: gambar.url, alt: gambar.alt }],
    },
  };
}

export function buatJsonLdFounder({
  profile,
  education,
  social_posts,
  certifications,
}: DataFounder) {
  const nama = profile.full_name;
  const deskripsi = buatDeskripsi(profile);
  const personId = `${URL_FOUNDER_PERUSAHAAN}#person`;
  const websiteId = `${URL_SITUS}/#website`;
  const profilePageId = `${URL_SITUS}/#profilepage`;
  const potretId = `${URL_SITUS}/#potret`;
  const perusahaanId = `${URL_PERUSAHAAN}/#organization`;
  const urlPotret = new URL(POTRET_FOUNDER.src, URL_SITUS).href;

  const institusiAktif = new Set(
    education
      .filter(({ end_year }) => !end_year || end_year === "now")
      .map(({ institution }) => institution.trim())
      .filter(Boolean),
  );
  const dokumentasi = social_posts
    .map(({ instagram_url }) => instagram_url)
    .filter(Boolean);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: URL_KANONIS,
        name: nama,
        alternateName: NAMA_SINGKAT_FOUNDER,
        inLanguage: "id-ID",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": profilePageId,
        url: URL_KANONIS,
        name: buatJudul(nama),
        description: deskripsi,
        inLanguage: "id-ID",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: { "@id": potretId },
        relatedLink: [URL_ORCID, URL_IEEE_DOKUMEN, ...dokumentasi],
      },
      {
        "@type": "Person",
        "@id": personId,
        name: nama,
        alternateName: [
          "A Faidhullah Farros Basykailakh",
          NAMA_SINGKAT_FOUNDER,
          "Farros",
        ],
        jobTitle: "Founder and Director",
        description: deskripsi,
        image: { "@id": potretId },
        url: URL_FOUNDER_PERUSAHAAN,
        mainEntityOfPage: { "@id": `${URL_FOUNDER_PERUSAHAAN}#profilepage` },
        identifier: {
          "@type": "PropertyValue",
          propertyID: "ORCID",
          value: ID_ORCID,
        },
        worksFor: { "@id": perusahaanId },
        hasCredential: certifications.length
          ? certifications.map(({ name, issuer, credential_url }) => ({
              "@type": "EducationalOccupationalCredential",
              name,
              recognizedBy: { "@type": "Organization", name: issuer },
              ...(credential_url ? { url: credential_url } : {}),
            }))
          : undefined,
        sameAs: [...buatTautanSosial(profile).map(({ url }) => url)],
        affiliation:
          institusiAktif.size > 0
            ? Array.from(institusiAktif, (namaInstitusi) => ({
                "@type": "EducationalOrganization",
                name: namaInstitusi,
              }))
            : undefined,
      },
      {
        "@type": "ImageObject",
        "@id": potretId,
        url: urlPotret,
        contentUrl: urlPotret,
        encodingFormat: "image/webp",
        caption: `Potret ${nama} mengenakan jas almamater Universitas Diponegoro`,
      },
      {
        "@type": "Organization",
        "@id": perusahaanId,
        name: "Sangkolo Mitra Teknologi",
        legalName: NAMA_PERUSAHAAN,
        url: `${URL_PERUSAHAAN}/`,
        founder: { "@id": personId },
      },
      {
        "@type": "ScholarlyArticle",
        "@id": `${URL_IEEE_DOKUMEN}#article`,
        url: URL_IEEE_DOKUMEN,
        sameAs: URL_IEEE_DOKUMEN,
        name: "Publikasi Ilmiah IEEE Xplore (#11792422)",
        author: { "@id": personId },
        publisher: { "@type": "Organization", name: "IEEE" },
        isPartOf: { "@type": "Periodical", name: "IEEE Xplore" },
      },
    ],
  };
}
