import type { Metadata } from "next";
import { TripCompanion } from "./TripCompanion";

export const metadata: Metadata = {
  title: "TCT 切地瓜｜四日縱走旅程夥伴",
  description: "鵝鑾鼻至富貴角四日自駕縱走的行動版行程、路線與安全指南。",
  other: {
    "codex-preview": "development",
  },
};

export default function Home() {
  return <TripCompanion />;
}
