import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { privacy } from "@/content/legal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How snippdigital collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return <LegalPage doc={privacy} />;
}
