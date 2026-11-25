import Image from "next/image";
import { POTRET_FOUNDER } from "@/lib/seo";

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
        {...POTRET_FOUNDER}
        alt={`${nama} mengenakan jas almamater Universitas Diponegoro`}
        preload
        unoptimized
        className="pembuka-potret"
      />
    </section>
  );
}
