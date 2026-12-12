import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Benchmarks",
  description:
    "Live Yatta JS benchmark results from CI, with runner, runtime and methodology — numbers with their machine, never bare.",
  alternates: { canonical: "/benchmarks" },
  openGraph: {
    title: "Benchmarks — YATTA",
    description: "Live Yatta JS benchmark results from CI.",
    url: "/benchmarks",
    images: ["/og-image.jpg"],
  },
};

export default function BenchmarksLayout({
  children,
}: {
  children: ReactNode;
}) {
  return children;
}
