import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";
import { terms } from "@/content/legal";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "The terms that apply to your use of the snippdigital website.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return <LegalPage doc={terms} />;
}
