export interface CreateShiftReportPayload {
  deposedInSafeAmount: number;
  envelopeNumber?: number;
  cashFloatServiceStart?: number;
  cashFloatServiceEnd?: number;
  comment?: string;
}
