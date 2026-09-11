// Local, bundled story library for v0.
// No backend, no login — the app runs fully offline.
// Later this module can be swapped for a Supabase-backed data source
// behind the same `Story` shape.

export type StorySection = {
  sequence: number;
  text: string;
};

export type Story = {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  ageMin: number;
  ageMax: number;
  readingTimeMinutes: number;
  category: string;
  theme: string; // e.g. "Honesty"
  moral: string;
  lesson: string;
  featured: boolean;
  // Visual identity used for gorgeous gradient cards before/without art.
  gradient: [string, string];
  accent: string;
  // Illustration key -> resolved to a bundled asset in ./illustrations.ts
  cover: string;
  sections: StorySection[];
};

export const STORIES: Story[] = [
  {
    id: 'honest-woodcutter',
    slug: 'the-honest-woodcutter',
    title: 'The Honest Woodcutter',
    shortDescription:
      'A poor woodcutter loses his axe in a river and is rewarded for his honesty.',
    ageMin: 4,
    ageMax: 8,
    readingTimeMinutes: 5,
    category: 'Fable',
    theme: 'Honesty',
    moral: 'Honesty is more valuable than riches.',
    lesson: 'Being honest is always the best choice, even when no one is looking.',
    featured: true,
    gradient: ['#4ECDC4', '#2C9C93'],
    accent: '#2C9C93',
    cover: 'honest-woodcutter',
    sections: [
      { sequence: 1, text: 'Once upon a time, a poor but honest woodcutter was chopping wood near a deep river. Suddenly, his old iron axe slipped from his hands and fell into the water with a loud SPLASH.' },
      { sequence: 2, text: 'The woodcutter sat down and cried. He had no money to buy a new axe. Without it, he could not work or feed his family.' },
      { sequence: 3, text: 'Hearing his cries, a kind water spirit appeared. "Why are you crying?" asked the spirit. The woodcutter explained his loss. The spirit dived into the water and brought up a beautiful golden axe. "Is this yours?" she asked.' },
      { sequence: 4, text: 'The woodcutter shook his head. "No, my axe is just an old iron one." The spirit dived again and brought up a silver axe. "How about this one?" she asked.' },
      { sequence: 5, text: '"No, that is not mine either," said the woodcutter. Finally, she brought up his old iron axe. "Yes! That is mine!" he smiled brightly.' },
      { sequence: 6, text: 'The spirit was so pleased with his honesty that she gave him all three axes: the gold, the silver, and the iron. The woodcutter went home happy and rich.' },
    ],
  },
  {
    id: 'thirsty-crow',
    slug: 'the-thirsty-crow',
    title: 'The Thirsty Crow',
    shortDescription:
      'A thirsty crow finds a clever way to drink water from a tall pitcher.',
    ageMin: 4,
    ageMax: 8,
    readingTimeMinutes: 4,
    category: 'Fable',
    theme: 'Cleverness',
    moral: 'Where there is a will, there is a way.',
    lesson: 'If you try hard and think creatively, you can solve difficult problems.',
    featured: true,
    gradient: ['#8E7CFF', '#6C5CE7'],
    accent: '#6C5CE7',
    cover: 'thirsty-crow',
    sections: [
      { sequence: 1, text: 'It was a very hot summer day. A crow was flying around, feeling very thirsty. He looked everywhere for water, but all the lakes and rivers were completely dry.' },
      { sequence: 2, text: 'Suddenly, he saw a pitcher in a garden. He flew down quickly to drink. But when he looked inside, there was very little water at the bottom. His beak could not reach it.' },
      { sequence: 3, text: 'He tried to push the pitcher over, but it was too heavy. He felt sad and hopeless. Then, he had a clever idea!' },
      { sequence: 4, text: 'He saw some small pebbles on the ground nearby. One by one, he picked them up in his beak and dropped them into the pitcher.' },
      { sequence: 5, text: 'Plop! Plop! Plop! Slowly, the water level started to rise. He kept dropping pebbles until the water reached the top of the pitcher.' },
      { sequence: 6, text: 'The clever crow drank the water happily and flew away, his thirst finally quenched.' },
    ],
  },
  {
    id: 'tortoise-and-hare',
    slug: 'the-tortoise-and-the-hare',
    title: 'The Tortoise and the Hare',
    shortDescription:
      'A slow tortoise and a fast hare have a race with a surprising result.',
    ageMin: 4,
    ageMax: 8,
    readingTimeMinutes: 6,
    category: 'Fable',
    theme: 'Perseverance',
    moral: 'Slow and steady wins the race.',
    lesson: 'Do not be overly boastful, and keep going even when you are behind.',
    featured: false,
    gradient: ['#FFB865', '#FF8C42'],
    accent: '#E5762B',
    cover: 'tortoise-and-hare',
    sections: [
      { sequence: 1, text: 'A hare was once boasting about his speed before the other animals. "I have never been beaten," he said, "when I put forth my full speed. I challenge anyone here to race with me."' },
      { sequence: 2, text: 'The tortoise said quietly, "I accept your challenge." "That is a good joke," said the hare; "I could dance around you all the way."' },
      { sequence: 3, text: '"Keep your boasting till you have beaten me," answered the tortoise. "Shall we race?" So a course was fixed and a start was made.' },
      { sequence: 4, text: 'The hare darted almost out of sight at once, but soon stopped and, to show his contempt for the tortoise, lay down to have a nap.' },
      { sequence: 5, text: 'The tortoise plodded on and plodded on, and when the hare awoke from his nap, he saw the tortoise just near the winning-post.' },
      { sequence: 6, text: 'The hare ran as fast as he could, but he could not overtake the tortoise in time. The slow tortoise had won the race!' },
    ],
  },
  {
    id: 'lion-and-mouse',
    slug: 'the-lion-and-the-mouse',
    title: 'The Lion and the Mouse',
    shortDescription: 'A tiny mouse promises to help a mighty lion one day.',
    ageMin: 4,
    ageMax: 7,
    readingTimeMinutes: 5,
    category: 'Fable',
    theme: 'Kindness',
    moral: 'Even the smallest friend can be a big help.',
    lesson: 'Kindness is never wasted, no matter how small the creature.',
    featured: true,
    gradient: ['#FFD46B', '#F5A623'],
    accent: '#D68910',
    cover: 'lion-and-mouse',
    sections: [
      { sequence: 1, text: 'A lion was asleep in the sun one day. A little mouse came out to play. The little mouse ran up the lion’s neck and slid down his back.' },
      { sequence: 2, text: 'The lion caught him with a great big smack! "I am going to eat you!" the lion roared.' },
      { sequence: 3, text: '"Oh, please let me go!" the mouse cried. "If you let me go, I will help you one day." The lion laughed and laughed. "You are too small to help me!" he said, but he let the mouse go.' },
      { sequence: 4, text: 'A few days later, the lion was walking in the jungle. He walked right into a trap! A big net fell on him.' },
      { sequence: 5, text: 'The lion roared loudly. The little mouse heard him. He ran to the lion and started to chew the ropes of the net with his sharp little teeth.' },
      { sequence: 6, text: 'Soon, the lion was free. "You were right, little mouse," the lion said. "Thank you." The lion and the mouse became best friends.' },
    ],
  },
  {
    id: 'boy-who-cried-wolf',
    slug: 'the-boy-who-cried-wolf',
    title: 'The Boy Who Cried Wolf',
    shortDescription: 'A shepherd boy plays a trick on the villagers once too often.',
    ageMin: 5,
    ageMax: 9,
    readingTimeMinutes: 5,
    category: 'Fable',
    theme: 'Truth',
    moral: 'Liars are not believed even when they speak the truth.',
    lesson: 'Telling lies will make people stop trusting you.',
    featured: false,
    gradient: ['#7FB2FF', '#4A78D6'],
    accent: '#3A66C4',
    cover: 'boy-who-cried-wolf',
    sections: [
      { sequence: 1, text: 'There was once a young shepherd boy who tended his sheep at the foot of a mountain near a dark forest.' },
      { sequence: 2, text: 'It was rather lonely for him all day, so he thought of a plan by which he could get a little company and some excitement.' },
      { sequence: 3, text: 'He rushed down towards the village calling out, "Wolf! Wolf!" and the villagers came out to meet him, and some of them stayed with him for a considerable time.' },
      { sequence: 4, text: 'This pleased the boy so much that a few days afterwards he tried the same trick, and again the villagers came to his help.' },
      { sequence: 5, text: 'But shortly after this a wolf actually did come out from the forest. The boy cried out, "Wolf! Wolf!" much louder than before.' },
      { sequence: 6, text: 'But this time the villagers, who had been fooled twice before, thought the boy was tricking them again, and nobody came. The boy learned that no one believes a liar, even when he tells the truth.' },
    ],
  },
  {
    id: 'ant-and-grasshopper',
    slug: 'the-ant-and-the-grasshopper',
    title: 'The Ant and the Grasshopper',
    shortDescription: 'An ant works hard for winter while a grasshopper plays.',
    ageMin: 5,
    ageMax: 9,
    readingTimeMinutes: 6,
    category: 'Fable',
    theme: 'Hard Work',
    moral: 'There is a time for work and a time for play.',
    lesson: 'It is important to prepare for the future instead of only playing today.',
    featured: false,
    gradient: ['#9BE36D', '#5FB63C'],
    accent: '#4A9A2C',
    cover: 'ant-and-grasshopper',
    sections: [
      { sequence: 1, text: 'One bright autumn day, a family of ants was bustling about in the warm sunshine, drying out the grain they had stored up during the summer.' },
      { sequence: 2, text: 'A starving grasshopper, his fiddle under his arm, came up and humbly begged for a bite to eat.' },
      { sequence: 3, text: '"What!" cried the ants in surprise, "haven’t you stored anything away for the winter? What in the world were you doing all last summer?"' },
      { sequence: 4, text: '"I did not have time to store any food," complained the grasshopper; "I was so busy making music that before I knew it the summer was gone."' },
      { sequence: 5, text: 'The ants shrugged their shoulders. "Making music, were you?" they said. "Then it is best to work and save, so winter never catches you hungry."' },
      { sequence: 6, text: 'The grasshopper thought carefully, and from that day on he learned to save a little for the days ahead.' },
    ],
  },
  {
    id: 'fox-and-grapes',
    slug: 'the-fox-and-the-grapes',
    title: 'The Fox and the Grapes',
    shortDescription: 'A hungry fox tries to reach a beautiful bunch of grapes.',
    ageMin: 4,
    ageMax: 8,
    readingTimeMinutes: 4,
    category: 'Fable',
    theme: 'Contentment',
    moral: 'It is easy to despise what you cannot get.',
    lesson: 'Do not pretend you do not want something just because you cannot have it.',
    featured: false,
    gradient: ['#FF8FA3', '#E5556E'],
    accent: '#D23E58',
    cover: 'fox-and-grapes',
    sections: [
      { sequence: 1, text: 'One hot summer day a fox was strolling through an orchard until he came to a bunch of grapes just ripening on a vine high above his head.' },
      { sequence: 2, text: '"Just the thing to quench my thirst," he said. Drawing back a few paces, he took a run and a jump, and just missed the bunch.' },
      { sequence: 3, text: 'Turning round again with a One, Two, Three, he jumped up, but with no greater success.' },
      { sequence: 4, text: 'Again and again he tried after the tempting grapes, but at last he had to give it up.' },
      { sequence: 5, text: 'He walked away with his nose in the air, saying, "I am sure they are sour anyway."' },
      { sequence: 6, text: 'And so it is easy to look down on what you cannot have.' },
    ],
  },
  {
    id: 'wolf-in-sheeps-clothing',
    slug: 'the-wolf-in-sheeps-clothing',
    title: "The Wolf in Sheep's Clothing",
    shortDescription: 'A wolf disguises himself as a sheep to sneak into the flock.',
    ageMin: 6,
    ageMax: 10,
    readingTimeMinutes: 5,
    category: 'Fable',
    theme: 'Wisdom',
    moral: 'Appearances can be deceiving.',
    lesson: 'Do not trust someone just because they look friendly on the outside.',
    featured: false,
    gradient: ['#A0A6C9', '#6B7299'],
    accent: '#565C82',
    cover: 'wolf-in-sheeps-clothing',
    sections: [
      { sequence: 1, text: 'A wolf found great difficulty in getting at the sheep because of the watchful shepherd and his dogs.' },
      { sequence: 2, text: 'But one day he found the skin of a sheep that had been thrown aside. He put it on over his own fur and strolled down among the sheep.' },
      { sequence: 3, text: 'A little lamb began to follow the wolf in the sheep’s clothing, thinking he was a friendly sheep.' },
      { sequence: 4, text: 'For a time the wolf fooled the flock, hiding his true self beneath the woolly disguise.' },
      { sequence: 5, text: 'But one evening the shepherd came into the fold and, looking closely, saw the sharp eyes beneath the wool.' },
      { sequence: 6, text: 'The clever shepherd was not fooled by a costume. Appearances can be very deceiving, so it is wise to look carefully.' },
    ],
  },
  {
    id: 'golden-goose',
    slug: 'the-golden-goose',
    title: 'The Golden Goose',
    shortDescription: 'A farmer discovers a goose that lays golden eggs.',
    ageMin: 5,
    ageMax: 9,
    readingTimeMinutes: 5,
    category: 'Fable',
    theme: 'Patience',
    moral: 'Greed can lead to losing everything.',
    lesson: 'Be thankful for what you have instead of always wanting more.',
    featured: false,
    gradient: ['#FFE07A', '#E8B923'],
    accent: '#C69A15',
    cover: 'golden-goose',
    sections: [
      { sequence: 1, text: 'There was once a countryman who owned the most wonderful goose you can imagine, for every day the goose laid a beautiful, glittering, golden egg.' },
      { sequence: 2, text: 'The countryman took the eggs to market and soon began to grow rich.' },
      { sequence: 3, text: 'But it was not long before he grew impatient. The goose gave him only a single golden egg a day, and he was not getting rich fast enough.' },
      { sequence: 4, text: 'Then one day a greedy idea came to him: he thought he could get all the golden eggs at once from inside the goose.' },
      { sequence: 5, text: 'But when he looked, there were no eggs inside at all, and now his wonderful goose could lay no more.' },
      { sequence: 6, text: 'Those who have plenty but always want more can end up losing all they have.' },
    ],
  },
  {
    id: 'bundle-of-sticks',
    slug: 'the-bundle-of-sticks',
    title: 'The Bundle of Sticks',
    shortDescription: 'A father teaches his sons a lesson about working together.',
    ageMin: 6,
    ageMax: 10,
    readingTimeMinutes: 4,
    category: 'Fable',
    theme: 'Unity',
    moral: 'Union gives strength.',
    lesson: 'You are stronger together when you do not fight among yourselves.',
    featured: false,
    gradient: ['#E0A87E', '#B87543'],
    accent: '#9A5E30',
    cover: 'bundle-of-sticks',
    sections: [
      { sequence: 1, text: 'An old man had sons who were always quarreling. To teach them a lesson, he asked his servants to bring in a bundle of sticks tied together.' },
      { sequence: 2, text: 'He handed the bundle to his eldest son and said, "Break it." The son strained and strained, but he could not break the bundle.' },
      { sequence: 3, text: 'Each of the other sons tried in turn, but none of them could break the bundle of sticks either.' },
      { sequence: 4, text: '"Untie the bundle," said the father, "and each of you take a single stick." When they had done so, he called out, "Now, break."' },
      { sequence: 5, text: 'Each stick snapped easily. "You see my meaning," said their father. "Together you are strong, but apart you are easily broken."' },
      { sequence: 6, text: 'The sons learned a valuable lesson about standing together as a family.' },
    ],
  },
];

export const getStoryById = (id: string): Story | undefined =>
  STORIES.find((s) => s.id === id);

export const featuredStories = (): Story[] => STORIES.filter((s) => s.featured);

export const storiesForAge = (age: number | null): Story[] => {
  if (age == null) return STORIES;
  return STORIES.filter((s) => s.ageMin <= age);
};
