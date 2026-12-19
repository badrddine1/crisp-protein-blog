export type RecipeCategorySlug =
  | 'chicken'
  | 'seafood'
  | 'beef'
  | 'breakfast'
  | 'vegetarian'
  | 'wraps-bowls';

export interface RecipeCategory {
  slug: RecipeCategorySlug;
  name: string;
  description: string;
  seoTitle: string;
  seoDescription: string;
}

export interface RecipeIngredient {
  amount: number | null;
  unit: string;
  item: string;
  note?: string;
}

export interface RecipeStep {
  title: string;
  instruction: string;
  tip?: string;
}

export interface RecipeFaq {
  question: string;
  answer: string;
}

export interface RecipeNutrition {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  fiber: number;
  sodiumMg?: number;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  excerpt: string;
  intro: string;
  whyItWorks: string[];
  category: RecipeCategorySlug;
  tags: string[];
  image: string;
  imageAlt: string;
  prepMinutes: number;
  cookMinutes: number;
  totalMinutes: number;
  servings: number;
  airFryerTempF: number;
  airFryerTempC: number;
  difficulty: 'Easy' | 'Medium';
  mealPrepDays: number;
  reheatInstructions: string;
  nutrition: RecipeNutrition;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  proTips: string[];
  faqs: RecipeFaq[];
  ratingValue: number;
  ratingCount: number;
  views: number;
  author: string;
  publishedAt: string;
  updatedAt: string;
  seoTitle: string;
  seoDescription: string;
  focusKeyword: string;
  featured?: boolean;
}

export interface Subscriber {
  id: string;
  email: string;
  source: string;
  createdAt: string;
}
