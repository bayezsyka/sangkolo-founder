import Image from "next/image";

export function PembukaFounder({ nama }: { nama: string }) {
  return (
    <section
      id="atas"
      aria-labelledby="judul-utama-founder"
      className="pembuka"
    >
      <h1 id="judul-utama-founder" className="pembuka-nama">
        {nama}
      </h1>

      <Image
        src="/images/potret-almamater.webp"
        width={1000}
        height={1197}
        alt={`${nama} mengenakan jas almamater Universitas Diponegoro`}
        preload
        unoptimized
        className="pembuka-potret"
      />
    </section>
  );
}
