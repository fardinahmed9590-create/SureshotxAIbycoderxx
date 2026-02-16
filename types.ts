
export type Language = 'en' | 'bn' | 'ur' | 'hi';

export interface LocalizationStrings {
  title: string;
  loginTitle: string;
  emailLabel: string;
  emailPlaceholder: string;
  keyLabel: string;
  keyPlaceholder: string;
  loginButton: string;
  needLicense: string;
  invalidKey: string;
  dashboardTitle: string;
  uploadZone: string;
  scanning: string;
  signalTitle: string;
  buySignal: string;
  sellSignal: string;
  confidence: string;
  analysisTitle: string;
  waitAnalysis: string;
}

export interface SignalData {
  type: 'BUY' | 'SELL';
  confidence: number;
  analysis: string;
}
