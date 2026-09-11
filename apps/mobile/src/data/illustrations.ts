import { ImageSourcePropType } from 'react-native';

// Static require map — Metro needs literal require() calls.
// Keyed by Story.cover.
export const COVERS: Record<string, ImageSourcePropType> = {
  'honest-woodcutter': require('../../assets/illustrations/honest-woodcutter.png'),
  'thirsty-crow': require('../../assets/illustrations/thirsty-crow.png'),
  'tortoise-and-hare': require('../../assets/illustrations/tortoise-and-hare.png'),
  'lion-and-mouse': require('../../assets/illustrations/lion-and-mouse.png'),
  'boy-who-cried-wolf': require('../../assets/illustrations/boy-who-cried-wolf.png'),
  'ant-and-grasshopper': require('../../assets/illustrations/ant-and-grasshopper.png'),
  'fox-and-grapes': require('../../assets/illustrations/fox-and-grapes.png'),
  'wolf-in-sheeps-clothing': require('../../assets/illustrations/wolf-in-sheeps-clothing.png'),
  'golden-goose': require('../../assets/illustrations/golden-goose.png'),
  'bundle-of-sticks': require('../../assets/illustrations/bundle-of-sticks.png'),
};

export const coverFor = (key: string): ImageSourcePropType | undefined =>
  COVERS[key];
