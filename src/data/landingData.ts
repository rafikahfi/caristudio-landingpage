import studiosRaw from "./studios.json";
import type { FeatureCardItem, HowItWorksStepItem, Studio, StudioIconName } from "../types/studio";

export const STUDIOS: Studio[] = studiosRaw as Studio[];
export const APP_URL = "https://caristudio.vercel.app/";

export const NAV_LINKS = [
  { href: "#fitur", label: "Fitur" },
  { href: "#cara-kerja", label: "Cara Kerja" },
  { href: "#tentang-kami", label: "Tentang Kami" },
] as const;

export const HIGHLIGHT_ITEMS: ReadonlyArray<{ icon: StudioIconName; text: string }> = [
  { icon: "pin", text: "Fokus wilayah Bekasi & sekitarnya" },
  { icon: "tag", text: "Info Harga Transparan" },
  { icon: "map", text: "Lokasi & Peta Jelas" },
  { icon: "corner", text: "Langsung Terhubung WhatsApp" },
];

export const FEATURE_CARDS: FeatureCardItem[] = [
  {
    id: "pencarian",
    icon: "search",
    label: "Pencarian & Kecamatan",
    title: "Cari Studio Sesuai Wilayahmu",
    description: "Filter cepat berdasarkan nama studio atau kecamatan di Bekasi agar latihan makin dekat.",
    href: "#studio",
    surfaceClass: "border-[#f2d7d7] bg-[#fff2f1]",
  },
  {
    id: "detail-lokasi",
    icon: "map",
    label: "Detail & Lokasi",
    title: "Cek Harga, Fasilitas & Peta",
    description:
      "Lihat tarif per jam, alamat lengkap, jam operasional, foto ruangan, dan peta lokasi sebelum berangkat.",
    href: "#cara-kerja",
    surfaceClass: "border-[#ebe4e1] bg-[#fbf8f6]",
  },
  {
    id: "pemesanan",
    icon: "corner",
    label: "Pemesanan Praktis",
    title: "Pesan Langsung via WhatsApp",
    description: "Atur jam mulai dan durasi, lalu konfirmasi pesanan langsung dengan studio tanpa ribet.",
    href: "#cara-kerja",
    surfaceClass: "border-line bg-white",
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStepItem[] = [
  {
    stepNumber: "01",
    icon: "search",
    title: "Cari & Filter Studio",
    description: "Ketik nama studio atau pilih kecamatan yang diinginkan.",
  },
  {
    stepNumber: "02",
    icon: "tag",
    title: "Bandingkan Pilihan",
    description: "Cek harga per jam, jam operasional, dan foto interior studio.",
  },
  {
    stepNumber: "03",
    icon: "pin",
    title: "Lihat Titik Lokasi",
    description: "Pastikan rute dan jarak studio lewat peta interaktif.",
  },
  {
    stepNumber: "04",
    icon: "corner",
    title: "Konfirmasi via WhatsApp",
    description: "Tentukan jam mulai dan durasi, lalu kirim detail pesanan ke studio.",
  },
];

export const DEMO_STUDIO: Studio = STUDIOS.find((studio) => studio.id === "6852831dd37c4638354d644a") ?? STUDIOS[0];

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString("id-ID")}`;
}

export function getStudioDetailUrl(studio: Studio): string {
  return `${APP_URL.replace(/\/$/, "")}/detail/${studio.id}`;
}
