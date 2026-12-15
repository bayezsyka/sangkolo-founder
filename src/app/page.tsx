import { tautanPendidikan } from '@/lib/pddikti';
import { ArrowUpRight, Download } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { FilterRekamJejak } from "@/components/filter-rekam-jejak";
import { PembukaFounder } from "@/components/pembuka-founder";
import {
  ambilDataFounder,
  buatTautanWhatsapp,
  formatPeriode,
} from "@/lib/founder";
import {
  buatJsonLdFounder,
  buatMetadataFounder,
  buatTautanSosial,
  ICON_FOUNDER,
  ID_ORCID,
  URL_FOUNDER_PERUSAHAAN,
  URL_IEEE_DOKUMEN,
  URL_IEEE_PENULIS,
  URL_ORCID,
  URL_GOOGLE_SCHOLAR,
  URL_SEMANTIC_SCHOLAR,
  URL_PERUSAHAAN,
} from "@/lib/seo";
import { formatBulanSertifikat } from "@/lib/sertifikat-founder";

function IkonOrcid() {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true">
      <circle cx="128" cy="128" r="128" fill="#A6CE39" />
      <path
        fill="#FFFFFF"
        d="M86.3,186.2H70.9V79.1h15.4v107.1z M88.7,56.8c0,5.5-4.5,10.1-10.1,10.1c-5.6,0-10.1-4.6-10.1-10.1c0-5.6,4.5-10.1,10.1-10.1C84.2,46.7,88.7,51.3,88.7,56.8z M108.9,79.1h41.6c39.6,0,57,28.3,57,53.6c0,27.5-21.5,53.6-56.8,53.6h-41.8V79.1z M124.3,172.4h24.5c34.9,0,42.9-26.5,42.9-39.7c0-21.5-13.7-39.7-43.7-39.7h-23.7V172.4z"
      />
    </svg>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const data = await ambilDataFounder();
  return buatMetadataFounder(data);
}

export default async function HalamanFounder() {
  const data = await ambilDataFounder();
  const {
    profile: profil,
    education,
    experiences,
    certifications,
    social_posts,
  } = data;
  const jsonLd = buatJsonLdFounder(data);
  const tautanWhatsapp = profil.phone ? buatTautanWhatsapp(profil.phone) : "";

  const paragrafBio = (profil.bio_id || profil.headline_id)
    .split(/\n\s*\n/)
    .map((paragraf) => paragraf.trim())
    .filter(Boolean);
  let [pengantarBio, ...lanjutanBio] = paragrafBio;
  if (pengantarBio && lanjutanBio.length === 0) {
    const [awal, ...lanjutan] = Array.from(
      new Intl.Segmenter("id", { granularity: "sentence" }).segment(
        pengantarBio,
      ),
    );
    pengantarBio = awal.segment.trim();
    const sisaBio = lanjutan
      .map(({ segment }) => segment)
      .join("")
      .trim();
    lanjutanBio = sisaBio ? [sisaBio] : [];
  }

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD Person dan ProfilePage diserialisasi aman dari server
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <main id="isi-utama" className="flex-1">
        <PembukaFounder nama={profil.full_name} />

        <section id="profil" aria-labelledby="judul-profil">
          <div className="bidang-gelap biografi">
            <div className="kolom-editorial">
              <h2 id="judul-profil" className="judul-editorial">
                Tentang saya
              </h2>
              <div className="biografi-naskah">
                {pengantarBio && (
                  <p className="biografi-pengantar">{pengantarBio}</p>
                )}
                {lanjutanBio.map((paragraf) => (
                  <p key={paragraf}>{paragraf}</p>
                ))}
              </div>
            </div>
          </div>

          <Image
            src="/images/potret-membaca.webp"
            width={1086}
            height={1448}
            alt={`${profil.full_name} mengenakan batik sambil membaca dokumen`}
            unoptimized
            className="biografi-potret"
          />
        </section>

        {education.length > 0 && (
          <section
            id="pendidikan"
            aria-labelledby="judul-pendidikan"
            className="bidang-gelap akademik"
          >
            <div className="kolom-editorial">
              <h2 id="judul-pendidikan" className="judul-editorial">
                Pendidikan
              </h2>
              <ul className="daftar-akademik">
                {education.map((pendidikan) => {
                  const program = pendidikan.program_major;
                  const pddikti = tautanPendidikan(pendidikan.institution);
                  const jenjang = pendidikan.level;
                  const keterangan =
                    program &&
                    !jenjang.toLowerCase().includes(program.toLowerCase())
                      ? `${jenjang} · ${program}`
                      : jenjang;
                  const periode = formatPeriode(
                    pendidikan.start_year,
                    pendidikan.end_year,
                  );

                  return (
                    <li key={pendidikan.id}>
                      <p className="entri-akademik">{pendidikan.institution}</p>
                      <p>{keterangan}</p>
                      {periode && <p className="teks-sekunder">{periode}</p>}
                      {pddikti && (
                        <div className="footer-tautan">
                          <a href={pddikti} target="_blank" rel="noopener noreferrer" className="tautan-editorial min-h-11"
                            aria-label={`Data PDDikti untuk ${pendidikan.institution}`}>
                            Lihat di PDDikti
                          </a>
                        </div>
                      )}
                    </li>
                  );
                })}
                <li>
                  <p className="entri-akademik">ORCID</p>
                  <p>Identitas peneliti permanen</p>
                  <div className="footer-tautan">
                    <a
                      href={URL_ORCID}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tautan-editorial"
                    >
                      <IkonOrcid />
                      <span>{ID_ORCID}</span>
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </li>
                <li>
                  <p className="entri-akademik">Google Scholar</p>
                  <div className="footer-tautan">
                    <a href={URL_GOOGLE_SCHOLAR} target="_blank" rel="noopener noreferrer" className="tautan-editorial">
                      Profil Google Scholar
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </li>
                <li>
                  <p className="entri-akademik">Semantic Scholar</p>
                  <div className="footer-tautan">
                    <a href={URL_SEMANTIC_SCHOLAR} target="_blank" rel="noopener noreferrer" className="tautan-editorial">
                      Profil Semantic Scholar
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </li>
                <li>
                  <p className="entri-akademik">IEEE Xplore</p>
                  <p>Publikasi ilmiah terindeks dan profil penulis</p>
                  <div className="footer-tautan">
                    <a
                      href={URL_IEEE_DOKUMEN}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tautan-editorial"
                    >
                      Dokumen #11792422
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                    <a
                      href={URL_IEEE_PENULIS}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tautan-editorial"
                    >
                      Profil Penulis IEEE
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </section>
        )}

        <section
          id="rekam-jejak"
          aria-labelledby="judul-rekam-jejak"
          className="arsip"
        >
          <div className="kolom-editorial">
            <h2 id="judul-rekam-jejak" className="judul-editorial arsip-judul">
              Rekam jejak
            </h2>
            <FilterRekamJejak pengalaman={experiences} />
          </div>
        </section>

        {certifications.length > 0 && (
          <section
            id="sertifikasi"
            aria-labelledby="judul-sertifikasi"
            className="arsip"
          >
            <div className="kolom-editorial">
              <h2 id="judul-sertifikasi" className="judul-editorial">
                Sertifikasi
              </h2>
              <ul className="daftar-akademik">
                {certifications.map(
                  ({
                    id,
                    name,
                    issuer,
                    issued_month,
                    expires_month,
                    credential_url,
                    skills,
                  }) => (
                    <li key={id}>
                      <h3 className="entri-akademik">{name}</h3>
                      <p className="teks-sekunder">
                        {issuer} ·{" "}
                        <time dateTime={issued_month}>
                          {formatBulanSertifikat(issued_month, "id-ID")}
                        </time>
                        {expires_month && (
                          <>
                            {" · Berlaku hingga "}
                            <time dateTime={expires_month}>
                              {formatBulanSertifikat(expires_month, "id-ID")}
                            </time>
                          </>
                        )}
                      </p>
                      {skills.length > 0 && <p>{skills.join(" · ")}</p>}
                      {credential_url && (
                        <a
                          href={credential_url}
                          target="_blank"
                          rel="noreferrer"
                          className="tautan-editorial"
                          aria-label={`Lihat kredensial ${name}`}
                        >
                          Lihat kredensial
                        </a>
                      )}
                    </li>
                  ),
                )}
              </ul>
            </div>
          </section>
        )}

        {social_posts.length > 0 && (
          <section
            id="dokumentasi"
            aria-labelledby="judul-dokumentasi"
            className="bidang-gelap dokumentasi"
          >
            <div className="kolom-editorial">
              <h2 id="judul-dokumentasi" className="judul-editorial">
                Dokumentasi lapangan
              </h2>
              <div className="daftar-dokumentasi">
                {social_posts.map((post) => (
                  <article key={post.id}>
                    {(post.start_date || post.location) && (
                      <p className="teks-sekunder">
                        {[post.start_date, post.location]
                          .filter(Boolean)
                          .join(" · ")}
                      </p>
                    )}
                    <h3>
                      {post.role_id ||
                        post.company_or_event_name_id ||
                        post.role_en ||
                        post.company_or_event_name_en}
                    </h3>
                    {(post.summary_id || post.summary_en) && (
                      <p>{post.summary_id || post.summary_en}</p>
                    )}
                    <a
                      href={post.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tautan-editorial"
                    >
                      Lihat dokumentasi
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section
          id="kontak"
          aria-labelledby="judul-kontak"
          className="bidang-gelap kontak"
        >
          <div className="kolom-editorial">
            <h2 id="judul-kontak" className="judul-editorial">
              Kontak
            </h2>
            <div className="kontak-korespondensi">
              {profil.email && (
                <a href={`mailto:${profil.email}`} className="kontak-email">
                  <span>{profil.email}</span>
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
              {tautanWhatsapp && (
                <a
                  href={tautanWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tautan-editorial"
                >
                  WhatsApp
                  <ArrowUpRight aria-hidden="true" />
                </a>
              )}
            </div>

            {profil.is_cv_enabled && (
              <div className="kontak-dokumen">
                <a
                  href={`${URL_FOUNDER_PERUSAHAAN}/cv/download?download=1`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tautan-berbingkai"
                >
                  Unduh CV ATS
                  <Download aria-hidden="true" />
                </a>
                <a
                  href={`${URL_FOUNDER_PERUSAHAAN}/cv`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tautan-editorial"
                >
                  Lihat CV web
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </div>
            )}

            <ul className="kontak-sosial" aria-label="Profil media sosial">
              {buatTautanSosial(profil).map(({ label, url }) => (
                <li key={label}>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tautan-editorial"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bidang-gelap footer-founder">
        <div className="kolom-editorial footer-tautan">
          <a href="#atas" className="logo-founder" aria-label="Kembali ke atas">
            <Image
              src={ICON_FOUNDER[0].src}
              width={44}
              height={44}
              alt={`Monogram ${profil.full_name}`}
              unoptimized
            />
          </a>
          <a
            href={URL_PERUSAHAAN}
            target="_blank"
            rel="noopener noreferrer"
            className="tautan-editorial"
          >
            PT Sangkolo Mitra Teknologi
          </a>
          <a
            href={URL_FOUNDER_PERUSAHAAN}
            target="_blank"
            rel="noopener noreferrer"
            className="tautan-editorial"
          >
            Profil di sangkolo.com
          </a>
        </div>
      </footer>
    </>
  );
}
