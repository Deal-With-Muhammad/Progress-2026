import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { TERMS } from "@/lib/legal";

export const metadata: Metadata = {
  title: TERMS.title,
  description: TERMS.description,
  alternates: { canonical: TERMS.path },
  openGraph: {
    type: "website",
    url: TERMS.path,
    siteName: "Progress",
    title: `${TERMS.title} · Progress`,
    description: TERMS.description,
    locale: "en_US",
  },
  twitter: {
    title: `${TERMS.title} · Progress`,
    description: TERMS.description,
  },
};

export default function Page() {
  return <LegalPage doc={TERMS} />;
}
