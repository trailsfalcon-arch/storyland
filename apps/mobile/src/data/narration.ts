// Audio assets are loaded conditionally.
// If narration MP3s haven't been generated yet, the app falls back to device TTS.
// Uncomment the NARRATION_MAP when you have generated the audio files.

/*
const NARRATION_MAP: Record<string, Record<number, number>> = {
  'honest-woodcutter': {
    1: require('../../assets/narration/honest-woodcutter/section-1.mp3'),
    2: require('../../assets/narration/honest-woodcutter/section-2.mp3'),
    3: require('../../assets/narration/honest-woodcutter/section-3.mp3'),
    4: require('../../assets/narration/honest-woodcutter/section-4.mp3'),
    5: require('../../assets/narration/honest-woodcutter/section-5.mp3'),
    6: require('../../assets/narration/honest-woodcutter/section-6.mp3'),
  },
  'thirsty-crow': {
    1: require('../../assets/narration/thirsty-crow/section-1.mp3'),
    2: require('../../assets/narration/thirsty-crow/section-2.mp3'),
    3: require('../../assets/narration/thirsty-crow/section-3.mp3'),
    4: require('../../assets/narration/thirsty-crow/section-4.mp3'),
    5: require('../../assets/narration/thirsty-crow/section-5.mp3'),
    6: require('../../assets/narration/thirsty-crow/section-6.mp3'),
  },
  'tortoise-and-hare': {
    1: require('../../assets/narration/tortoise-and-hare/section-1.mp3'),
    2: require('../../assets/narration/tortoise-and-hare/section-2.mp3'),
    3: require('../../assets/narration/tortoise-and-hare/section-3.mp3'),
    4: require('../../assets/narration/tortoise-and-hare/section-4.mp3'),
    5: require('../../assets/narration/tortoise-and-hare/section-5.mp3'),
    6: require('../../assets/narration/tortoise-and-hare/section-6.mp3'),
  },
  'lion-and-mouse': {
    1: require('../../assets/narration/lion-and-mouse/section-1.mp3'),
    2: require('../../assets/narration/lion-and-mouse/section-2.mp3'),
    3: require('../../assets/narration/lion-and-mouse/section-3.mp3'),
    4: require('../../assets/narration/lion-and-mouse/section-4.mp3'),
    5: require('../../assets/narration/lion-and-mouse/section-5.mp3'),
    6: require('../../assets/narration/lion-and-mouse/section-6.mp3'),
  },
  'boy-who-cried-wolf': {
    1: require('../../assets/narration/boy-who-cried-wolf/section-1.mp3'),
    2: require('../../assets/narration/boy-who-cried-wolf/section-2.mp3'),
    3: require('../../assets/narration/boy-who-cried-wolf/section-3.mp3'),
    4: require('../../assets/narration/boy-who-cried-wolf/section-4.mp3'),
    5: require('../../assets/narration/boy-who-cried-wolf/section-5.mp3'),
    6: require('../../assets/narration/boy-who-cried-wolf/section-6.mp3'),
  },
  'ant-and-grasshopper': {
    1: require('../../assets/narration/ant-and-grasshopper/section-1.mp3'),
    2: require('../../assets/narration/ant-and-grasshopper/section-2.mp3'),
    3: require('../../assets/narration/ant-and-grasshopper/section-3.mp3'),
    4: require('../../assets/narration/ant-and-grasshopper/section-4.mp3'),
    5: require('../../assets/narration/ant-and-grasshopper/section-5.mp3'),
    6: require('../../assets/narration/ant-and-grasshopper/section-6.mp3'),
  },
  'fox-and-grapes': {
    1: require('../../assets/narration/fox-and-grapes/section-1.mp3'),
    2: require('../../assets/narration/fox-and-grapes/section-2.mp3'),
    3: require('../../assets/narration/fox-and-grapes/section-3.mp3'),
    4: require('../../assets/narration/fox-and-grapes/section-4.mp3'),
    5: require('../../assets/narration/fox-and-grapes/section-5.mp3'),
    6: require('../../assets/narration/fox-and-grapes/section-6.mp3'),
  },
  'wolf-in-sheeps-clothing': {
    1: require('../../assets/narration/wolf-in-sheeps-clothing/section-1.mp3'),
    2: require('../../assets/narration/wolf-in-sheeps-clothing/section-2.mp3'),
    3: require('../../assets/narration/wolf-in-sheeps-clothing/section-3.mp3'),
    4: require('../../assets/narration/wolf-in-sheeps-clothing/section-4.mp3'),
    5: require('../../assets/narration/wolf-in-sheeps-clothing/section-5.mp3'),
    6: require('../../assets/narration/wolf-in-sheeps-clothing/section-6.mp3'),
  },
  'golden-goose': {
    1: require('../../assets/narration/golden-goose/section-1.mp3'),
    2: require('../../assets/narration/golden-goose/section-2.mp3'),
    3: require('../../assets/narration/golden-goose/section-3.mp3'),
    4: require('../../assets/narration/golden-goose/section-4.mp3'),
    5: require('../../assets/narration/golden-goose/section-5.mp3'),
    6: require('../../assets/narration/golden-goose/section-6.mp3'),
  },
  'bundle-of-sticks': {
    1: require('../../assets/narration/bundle-of-sticks/section-1.mp3'),
    2: require('../../assets/narration/bundle-of-sticks/section-2.mp3'),
    3: require('../../assets/narration/bundle-of-sticks/section-3.mp3'),
    4: require('../../assets/narration/bundle-of-sticks/section-4.mp3'),
    5: require('../../assets/narration/bundle-of-sticks/section-5.mp3'),
    6: require('../../assets/narration/bundle-of-sticks/section-6.mp3'),
  },
};
*/

export function getNarrationAudio(storySlug: string, sectionSequence: number): number | null {
  // Uncomment the following lines when audio files are generated:
  // return NARRATION_MAP[storySlug]?.[sectionSequence] ?? null;
  return null;
}
