
export interface NutritionData {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sugar: number;
  vitamins: string[];
}

export interface FoodAnalysis {
  name: string;
  description: string;
  nutrition: NutritionData;
  dietaryTags: string[];
  history: string;
  benefits: string[];
  commonUses: string[];
  origin: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}
