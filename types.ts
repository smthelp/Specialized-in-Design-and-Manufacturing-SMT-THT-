
export type AppTheme = 'light' | 'dark';

export type AppStatus = 'idle' | 'loading' | 'completed' | 'error';

export interface AdVariation {
  id: string;
  source: string; // The prompt text or original image filename
  status: 'loading' | 'completed' | 'error';
  imageUrl: string | null; // base64 data URL
}
