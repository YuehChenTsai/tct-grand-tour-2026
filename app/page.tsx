import type { Metadata } from "next";
import { TripCompanion } from "./TripCompanion";

export const metadata: Metadata = {
  title: "四天縱走旅程夥伴",
};

export default function Home() {
  return <TripCompanion />;
}
