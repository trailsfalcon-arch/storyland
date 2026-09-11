export type Story = {
  id: string;
  slug: string;
  title: string;
  short_description: string;
  age_min: number;
  age_max: number;
  reading_time_minutes: number;
  difficulty: 'easy' | 'medium' | 'hard';
  category: string;
  moral: string;
  lesson: string;
  status: 'draft' | 'review' | 'published' | 'archived';
  featured: boolean;
  cover_image: string | null;
  created_at: string;
  updated_at: string;
};

export type StorySection = {
  id: string;
  story_id: string;
  sequence: number;
  text: string;
  image: string | null;
  audio_url: string | null;
};

export type StoryQuestion = {
  id: string;
  story_id: string;
  question: string;
  type: 'multiple_choice' | 'true_false' | 'reflection';
  options: any; // jsonb
  correct_answer: string;
  explanation: string;
  age_min: number;
  age_max: number;
};

export type UserProfile = {
  id: string;
  display_name: string | null;
  child_age: number | null;
  preferred_language: string;
  created_at: string;
  updated_at: string;
};
