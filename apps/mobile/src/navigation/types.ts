export type RootStackParamList = {
  Onboarding: undefined;
  Home: undefined;
  StoryDetail: { storyId: string };
  StoryReader: { storyId: string; mode?: 'read' | 'listen' };
  Complete: { storyId: string };
  AboutPrivacy: undefined;
};
