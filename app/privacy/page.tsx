import type { Metadata } from "next";

import { LegalPage } from "@/components/legal-page";
import { PRIVACY } from "@/lib/legal";

export const metadata: Metadata = {
  title: PRIVACY.title,
  description: PRIVACY.description,
  alternates: { canonical: PRIVACY.path },
  openGraph: {
    type: "website",
    url: PRIVACY.path,
    siteName: "Progress",
    title: `${PRIVACY.title} · Progress`,
    description: PRIVACY.description,
    locale: "en_US",
  },
  twitter: {
    title: `${PRIVACY.title} · Progress`,
    description: PRIVACY.description,
  },
};

export default function Page() {
  return <LegalPage doc={PRIVACY} />;
}
