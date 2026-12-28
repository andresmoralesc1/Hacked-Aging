import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Mi Panel — Hacked Aging",
  robots: { index: false, follow: false },
};

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
