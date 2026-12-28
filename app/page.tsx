import type { Metadata } from "next";
import GlowherPageTemplate from "@/components/GlowherPageTemplate";

export const metadata: Metadata = {
  title: "GlowHer by YogHer — Your Face Deserves a Workout Too!",
  description:
    "Join live online face yoga classes guided by trained women instructors. Work on facial movements, massage techniques and daily self-care routines — all from the comfort of your home.",
  alternates: {
    canonical: "https://glowher.yogher.in/",
  },
  openGraph: {
    title: "GlowHer by YogHer — Your Face Deserves a Workout Too!",
    description:
      "Join live online face yoga classes guided by trained women instructors. Work on facial movements, massage techniques and daily self-care routines — all from the comfort of your home.",
    url: "https://glowher.yogher.in/",
    siteName: "GlowHer by YogHer",
    images: [
      {
        url: "/brand/glowher-logo.png",
        width: 256,
        height: 256,
        alt: "GlowHer by YogHer",
      },
    ],
  },
};

export default function GlowherPage() {
  return <GlowherPageTemplate />;
}
