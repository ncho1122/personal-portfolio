// ─────────────────────────────────────────────────────────────
//  CERTIFICATES — add a new entry here + drop the files in
//  public/certificates/ and it appears automatically.
//
//  1. Put your image at  public/certificates/<id>.png  (or .jpg/.webp)
//  2. (Optional) Put the PDF at public/certificates/<id>.pdf
//  3. Add one object to the array below.
//
//  No sample/fake certificates are included on purpose.
// ─────────────────────────────────────────────────────────────

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  /** ISO date, e.g. "2026-11-30" */
  date: string;
  category: string;
  /** Path under /public, e.g. "/certificates/certificate-001.png" */
  image: string;
  /** Optional PDF path, e.g. "/certificates/certificate-001.pdf" */
  pdf?: string;
  credentialId?: string;
  verificationUrl?: string;
};

export const certificates: Certificate[] = [
  {
    id: "certificate-001",
    title: "Dasar AI",
    issuer: "Dicoding",
    date: "2025-09-28",
    category: "Technology",
    image: "/certificates/sertifikat-001.png",
  },
  {
    id: "certificate-002",
    title: "C Programming",
    issuer: "BINUS Online",
    date: "2026-11-14",
    category: "Technology",
    image: "/certificates/sertifikat-002.png",
  },
  {
    id: "certificate-001",
    title: "Dasar AI",
    issuer: "Dicoding",
    date: "2025-09-28",
    category: "Technology",
    image: "/certificates/sertifikat-003.pdf",
  },
];


/** Basic sanity checks so a broken entry never breaks the page. */
export function isValidCertificate(c: Certificate): boolean {
  if (!c?.id || !c?.title || !c?.issuer || !c?.date || !c?.category) return false;
  if (!c.image || !c.image.startsWith("/")) return false;
  if (c.pdf && !c.pdf.toLowerCase().endsWith(".pdf")) return false;
  if (c.verificationUrl && !/^https?:\/\//i.test(c.verificationUrl)) return false;
  return true;
}

export function getCategories(list: Certificate[]): string[] {
  return Array.from(new Set(list.map((c) => c.category))).sort((a, b) => a.localeCompare(b));
}
