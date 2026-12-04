export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issued: string;
  credentialId: string | null;
  credentialUrl: string | null;
  file: string | null;
  verified: boolean;
}

/** Published only when the certificate file or credential URL is supplied. */
export const certifications: Certification[] = [];

export const certificationsNote =
  "Certifications are listed only with an issuer, issue date and verifiable credential. Records are pending publication.";
