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
  URL_FOUNDER_PERUSAHAAN,
  URL_IEEE_DOKUMEN,
  URL_IEEE_PENULIS,
  URL_PERUSAHAAN,
} from "@/lib/seo";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const data = await ambilDataFounder();
  return buatMetadataFounder(data);
}

export default async function HalamanFounder() {
  const data = await ambilDataFounder();
  const { profile: profil, education, experiences, social_posts } = data;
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
                    </li>
                  );
                })}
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
