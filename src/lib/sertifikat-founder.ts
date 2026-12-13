export const penerbitSertifikat = "Cisco Networking Academy";

export const sertifikatFounder = [
  {
    nama: "Digital Safety and Security Awareness",
    bulan: "2026-11",
    url: "https://www.credly.com/badges/24033dca-3568-427e-b079-321c807b6fb6",
    keahlian: [
      "Cybersecurity",
      "Information Security",
      "Data Privacy",
      "Digital Safety",
      "Security Awareness",
    ],
  },
  {
    nama: "CCNA: Introduction to Networks",
    bulan: "2026-01",
    url: "https://www.credly.com/badges/c639cc56-a318-4456-a535-397182128bd1",
    keahlian: [
      "Computer Networking",
      "TCP/IP",
      "Network Configuration",
      "Cisco Networking",
      "Network Troubleshooting",
    ],
  },
  {
    nama: "CCNA: Switching, Routing, and Wireless Essentials",
    bulan: "2025-07",
    url: "https://www.credly.com/badges/32dc935d-6ba8-4405-b531-d6bbcc3a6904",
    keahlian: [
      "Routing",
      "Network Switching",
      "Virtual Local Area Network (VLAN)",
      "Wireless Networking",
      "Network Security",
    ],
  },
  {
    nama: "IT Essentials",
    bulan: "2024-02",
    url: "https://www.credly.com/badges/bb885fda-eec9-4532-b5cf-55fc84d6f6ea",
    keahlian: [
      "IT Support",
      "Computer Hardware",
      "Troubleshooting",
      "Operating Systems",
      "Virtualization",
    ],
  },
] as const;

export function formatBulanSertifikat(bulan: string, locale: string) {
  return new Intl.DateTimeFormat(locale, {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${bulan}-01T00:00:00Z`));
}
