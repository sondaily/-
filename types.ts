
export interface AudioGenerationState {
  isGenerating: boolean;
  error: string | null;
  generatedAudioUrl: string | null;
  progressMessage: string;
}

export interface ReferenceMedia {
  file: File;
  base64: string;
  previewUrl: string;
  type: 'audio' | 'video';
}
