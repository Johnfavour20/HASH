
export enum VerificationStatus {
  VALID = 'Valid',
  PENDING = 'Pending',
  FAKE = 'Fake',
  HIGH_RISK = 'High Risk',
  SUSPICIOUS = 'Suspicious',
  KNOWN_SCAM = 'Known Scam'
}

export interface VerificationResult {
  status: VerificationStatus;
  reason: string;
  details?: {
    sender?: string;
    receiver?: string;
    amount?: string;
    date?: string;
    history?: string;
  };
}
