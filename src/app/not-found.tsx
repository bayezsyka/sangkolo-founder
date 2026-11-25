import Link from "next/link";

export default function HalamanTidakDitemukan() {
  return (
    <main className="bidang-gelap grid min-h-svh content-center">
      <div className="kolom-editorial py-12">
        <h1 className="judul-editorial">Halaman tidak ditemukan</h1>
        <Link href="/" className="tautan-berbingkai mt-8">
          Kembali ke beranda
        </Link>
      </div>
    </main>
  );
}
