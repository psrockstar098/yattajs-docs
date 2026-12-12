import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Compare",
  description:
    "Yatta JS compared with NestJS, Fastify, Hono, AdonisJS, Elysia, Express and Koa — weighted scores, honest limits included.",
  alternates: { canonical: "/compare" },
  openGraph: {
    title: "Compare — YATTA",
    description:
      "Yatta JS compared with NestJS, Fastify, Hono, AdonisJS, Elysia, Express and Koa.",
    url: "/compare",
    images: ["/og-image.jpg"],
  },
};

export default function CompareLayout({ children }: { children: ReactNode }) {
  return children;
}
