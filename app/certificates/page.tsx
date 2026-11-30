import type { Metadata } from "next";
import { Award } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CertificatesHero from "@/components/CertificatesHero";
import CertificateGallery from "@/components/CertificateGallery";
import { certificates, isValidCertificate } from "@/data/certificates";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Certifications",
  description: `Certifications and credentials earned by ${profile.displayName} — ${profile.role}.`,
  alternates: { canonical: "/certificates" },
  openGraph: {
    type: "website",
    url: `${profile.siteUrl}/certificates`,
    title: `Certifications — ${profile.displayName}`,
    description: `Certifications and credentials earned by ${profile.displayName}.`,
  },
  twitter: {
    card: "summary_large_image",
    title: `Certifications — ${profile.displayName}`,
    description: `Certifications and credentials earned by ${profile.displayName}.`,
  },
};

export default function CertificatesPage() {
  const items = certificates.filter(isValidCertificate);

  return (
    <>
      <Navbar />
      <main>
        <CertificatesHero count={items.length} />

        {items.length > 0 ? (
          <CertificateGallery items={items} />
        ) : (
          <section className="border-b border-line">
            <div className="mx-auto max-w-shell px-6 py-24 sm:py-32">
              <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-line bg-paper p-12 text-center">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-line bg-white">
                  <Award className="text-muted" size={26} />
                </span>
                <h2 className="mt-6 text-xl font-semibold tracking-tight">
                  No certificates yet
                </h2>
                <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
                  Certifications will appear here as they&apos;re added. Each one
                  includes the issuer, date, category, and a preview of the
                  original document.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
