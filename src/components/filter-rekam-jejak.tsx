"use client";

import { ChevronDown } from "lucide-react";
import { useState } from "react";
import {
  formatPeriode,
  type PengalamanFounder,
  pecahBarisRingkasan,
} from "@/lib/founder";

interface FilterRekamJejakProps {
  pengalaman: PengalamanFounder[];
}

const labelKategori = {
  semua: "Semua",
  karier: "Karier",
  proyek: "Proyek",
  organisasi: "Organisasi",
};

type KategoriFilter = keyof typeof labelKategori;

const daftarKategori = Object.keys(labelKategori) as KategoriFilter[];

function petakanKategori(
  tipe?: PengalamanFounder["type"],
): Exclude<KategoriFilter, "semua"> {
  if (tipe === "project") return "proyek";
  if (tipe === "work" || !tipe) return "karier";
  return "organisasi";
}

export function FilterRekamJejak({ pengalaman }: FilterRekamJejakProps) {
  const [kategoriAktif, setKategoriAktif] = useState<KategoriFilter>("semua");
  const [tahunAktif, setTahunAktif] = useState("semua");

  const tahunMulai = pengalaman
    .map((item) => item.start_date?.slice(0, 4) ?? "")
    .filter((tahun) => /^\d{4}$/.test(tahun));
  const daftarTahun = Array.from(new Set(tahunMulai)).sort(
    (a, b) => Number(b) - Number(a),
  );

  const daftarTersaring = pengalaman.filter((item) => {
    const cocokKategori =
      kategoriAktif === "semua" || petakanKategori(item.type) === kategoriAktif;
    const cocokTahun =
      tahunAktif === "semua" || item.start_date?.slice(0, 4) === tahunAktif;
    return cocokKategori && cocokTahun;
  });

  return (
    <div>
      <div className="arsip-filter">
        <fieldset aria-label="Kategori rekam jejak" className="arsip-kategori">
          {daftarKategori.map((kategori) => (
            <button
              key={kategori}
              type="button"
              aria-pressed={kategoriAktif === kategori}
              onClick={() => {
                setKategoriAktif(kategori);
                setTahunAktif("semua");
              }}
            >
              {labelKategori[kategori]}
            </button>
          ))}
        </fieldset>

        {daftarTahun.length > 0 && (
          <label className="arsip-tahun">
            <span className="sr-only">Tahun mulai</span>
            <select
              value={tahunAktif}
              onChange={(e) => setTahunAktif(e.target.value)}
            >
              <option value="semua">Semua tahun</option>
              {daftarTahun.map((tahun) => (
                <option key={tahun} value={tahun}>
                  {tahun}
                </option>
              ))}
            </select>
            <ChevronDown aria-hidden="true" />
          </label>
        )}
      </div>

      <p className="sr-only" aria-live="polite">
        Menampilkan {daftarTersaring.length} entri rekam jejak.
      </p>

      <div>
        {daftarTersaring.map((item) => {
          const kategori = petakanKategori(item.type);
          const peran = item.role_id || item.role_en || item.role || "";
          const entitas =
            item.company_or_event_name_id ||
            item.company_or_event_name_en ||
            item.company_or_event_name ||
            "";
          const periode = formatPeriode(item.start_date, item.end_date);
          const sedangBerjalan =
            !item.end_date ||
            item.end_date === "now" ||
            (!/^\d{4}$/.test(item.end_date) &&
              new Date(item.end_date) > new Date());
          const poinRingkasan = pecahBarisRingkasan(
            item.summary_id || item.summary_en,
          );
          const pembaruan = (item.updates ?? [])
            .map((u) => u.content_id || u.content_en || u.content)
            .filter((teks): teks is string => Boolean(teks));
          const detail = poinRingkasan.length > 0 ? poinRingkasan : pembaruan;
          const judul = entitas || peran;

          return (
            <article key={item.id} className="arsip-entri">
              <div className="arsip-meta">
                {periode && <p>{periode}</p>}
                <p className="teks-sekunder">
                  {labelKategori[kategori]}
                  {sedangBerjalan && " · Aktif"}
                </p>
                {item.location && (
                  <p className="teks-sekunder">{item.location}</p>
                )}
              </div>

              <div className="arsip-naskah">
                <h3>{judul}</h3>
                {entitas && peran !== entitas && <p>{peran}</p>}
                {item.umbrella_organization && (
                  <p className="teks-sekunder">{item.umbrella_organization}</p>
                )}

                {detail.length > 0 && (
                  <details>
                    <summary aria-label={`Rincian kontribusi: ${judul}`}>
                      Rincian kontribusi
                      <ChevronDown aria-hidden="true" />
                    </summary>
                    <ul>
                      {detail.map((baris, indeks) => (
                        <li key={`${indeks}-${baris}`}>{baris}</li>
                      ))}
                    </ul>
                  </details>
                )}
              </div>
            </article>
          );
        })}

        {daftarTersaring.length === 0 && (
          <div className="arsip-kosong">
            <p>Tidak ada catatan untuk filter ini.</p>
            {(kategoriAktif !== "semua" || tahunAktif !== "semua") && (
              <button
                type="button"
                className="tautan-editorial"
                onClick={() => {
                  setKategoriAktif("semua");
                  setTahunAktif("semua");
                }}
              >
                Tampilkan semua rekam jejak
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
