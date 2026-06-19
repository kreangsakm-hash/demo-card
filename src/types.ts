export interface ArtPrompt {
  id: string;
  title: string;
  englishTitle: string;
  category: string;
  description: string;
  hint: string;
  difficulty: 'Easy' | 'Medium' | 'Challenging';
  colorScheme: string; // Style identifier or instructions
  isAiGenerated?: boolean;
}

export interface DrawingAction {
  points: { x: number; y: number }[];
  color: string;
  width: number;
}
