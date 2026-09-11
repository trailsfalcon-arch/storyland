INSERT INTO public.stories (id, slug, title, short_description, age_min, age_max, reading_time_minutes, difficulty, category, moral, lesson, status, featured)
VALUES
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 'the-honest-woodcutter', 'The Honest Woodcutter', 'A poor woodcutter loses his axe in a river and is rewarded for his honesty.', 4, 8, 5, 'easy', 'Fable', 'Honesty is more valuable than riches.', 'Being honest is always the best choice, even when no one is looking.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 'the-thirsty-crow', 'The Thirsty Crow', 'A thirsty crow finds a clever way to drink water from a tall pitcher.', 4, 8, 4, 'easy', 'Fable', 'Where there is a will, there is a way.', 'If you try hard and think creatively, you can solve difficult problems.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 'the-tortoise-and-the-hare', 'The Tortoise and the Hare', 'A slow tortoise and a fast hare have a race with a surprising result.', 4, 8, 6, 'easy', 'Fable', 'Slow and steady wins the race.', 'Do not be overly boastful, and keep going even when you are behind.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 'the-lion-and-the-mouse', 'The Lion and the Mouse', 'A tiny mouse promises to help a mighty lion one day.', 4, 7, 5, 'easy', 'Fable', 'Even the smallest friend can be a big help.', 'Kindness is never wasted, no matter how small the creature.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 'the-boy-who-cried-wolf', 'The Boy Who Cried Wolf', 'A shepherd boy plays a trick on the villagers once too often.', 5, 9, 5, 'medium', 'Fable', 'Liars are not believed even when they speak the truth.', 'Telling lies will make people stop trusting you.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 'the-ant-and-the-grasshopper', 'The Ant and the Grasshopper', 'An ant works hard for winter while a grasshopper plays.', 5, 9, 6, 'medium', 'Fable', 'There is a time for work and a time for play.', 'It is important to prepare for the future instead of only playing today.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 'the-fox-and-the-grapes', 'The Fox and the Grapes', 'A hungry fox tries to reach a beautiful bunch of grapes.', 4, 8, 4, 'easy', 'Fable', 'It is easy to despise what you cannot get.', 'Do not pretend you do not want something just because you cannot have it.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 'the-wolf-in-sheeps-clothing', 'The Wolf in Sheep''s Clothing', 'A wolf disguises himself as a sheep to sneak into the flock.', 6, 10, 5, 'medium', 'Fable', 'Appearances can be deceiving.', 'Do not trust someone just because they look friendly on the outside.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 'the-golden-goose', 'The Golden Goose', 'A farmer discovers a goose that lays golden eggs.', 5, 9, 5, 'medium', 'Fable', 'Greed can lead to losing everything.', 'Be thankful for what you have instead of always wanting more.', 'published', true),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 'the-bundle-of-sticks', 'The Bundle of Sticks', 'A father teaches his sons a lesson about working together.', 6, 10, 4, 'medium', 'Fable', 'Union gives strength.', 'You are stronger together when you do not fight among yourselves.', 'published', true);

INSERT INTO public.story_sections (story_id, sequence, text)
VALUES
  -- 1
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 1, 'Once upon a time, a poor but honest woodcutter was chopping wood near a deep river. Suddenly, his old iron axe slipped from his hands and fell into the water with a loud SPLASH.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 2, 'The woodcutter sat down and cried. He had no money to buy a new axe. Without it, he could not work or feed his family.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 3, 'Hearing his cries, a kind water spirit appeared. "Why are you crying?" asked the spirit. The woodcutter explained his loss. The spirit dived into the water and brought up a beautiful golden axe. "Is this yours?" she asked.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 4, 'The woodcutter shook his head. "No, my axe is just an old iron one." The spirit dived again and brought up a silver axe. "How about this one?" she asked.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 5, '"No, that is not mine either," said the woodcutter. Finally, she brought up his old iron axe. "Yes! That is mine!" he smiled brightly.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11', 6, 'The spirit was so pleased with his honesty that she gave him all three axes: the gold, the silver, and the iron. The woodcutter went home happy and rich.'),
  -- 2
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 1, 'It was a very hot summer day. A crow was flying around, feeling very thirsty. He looked everywhere for water, but all the lakes and rivers were completely dry.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 2, 'Suddenly, he saw a pitcher in a garden. He flew down quickly to drink. But when he looked inside, there was very little water at the bottom. His beak could not reach it.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 3, 'He tried to push the pitcher over, but it was too heavy. He felt sad and hopeless. Then, he had a clever idea!'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 4, 'He saw some small pebbles on the ground nearby. One by one, he picked them up in his beak and dropped them into the pitcher.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 5, 'Plop! Plop! Plop! Slowly, the water level started to rise. He kept dropping pebbles until the water reached the top of the pitcher.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a12', 6, 'The clever crow drank the water happily and flew away, his thirst finally quenched.'),
  -- 3
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 1, 'A hare was once boasting about his speed before the other animals. "I have never been beaten," he said, "when I put forth my full speed. I challenge anyone here to race with me."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 2, 'The tortoise said quietly, "I accept your challenge." "That is a good joke," said the hare; "I could dance around you all the way."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 3, '"Keep your boasting till you''ve beaten," answered the tortoise. "Shall we race?" So a course was fixed and a start was made.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 4, 'The hare darted almost out of sight at once, but soon stopped and, to show his contempt for the tortoise, lay down to have a nap.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 5, 'The tortoise plodded on and plodded on, and when the hare awoke from his nap, he saw the tortoise just near the winning-post.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a13', 6, 'The hare ran as fast as he could, but he could not overtake the tortoise in time. The slow tortoise had won the race!'),
  -- 4
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 1, 'A lion was asleep in the sun one day. A little mouse came out to play. The little mouse ran up the lion''s neck and slid down his back.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 2, 'The lion caught him with a great big smack! "I''m going to eat you!" the lion roared.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 3, '"Oh, please let me go!" the mouse cried. "If you let me go, I will help you one day." The lion laughed and laughed. "You are too small to help me!" he said, but he let the mouse go.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 4, 'A few days later, the lion was walking in the jungle. He walked right into a trap! A big net fell on him.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 5, 'The lion roared loudly. The little mouse heard him. He ran to the lion and started to chew the ropes of the net with his sharp little teeth.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a14', 6, 'Soon, the lion was free. "You were right, little mouse," the lion said. "Thank you." The lion and the mouse became best friends.'),
  -- 5
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 1, 'There was once a young shepherd boy who tended his sheep at the foot of a mountain near a dark forest.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 2, 'It was rather lonely for him all day, so he thought of a plan by which he could get a little company and some excitement.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 3, 'He rushed down towards the village calling out, "Wolf! Wolf!" and the villagers came out to meet him, and some of them stayed with him for a considerable time.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 4, 'This pleased the boy so much that a few days afterwards he tried the same trick, and again the villagers came to his help.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 5, 'But shortly after this a wolf actually did come out from the forest and began to worry the sheep. The boy cried out, "Wolf! Wolf!" much louder than before.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a15', 6, 'But this time the villagers, who had been fooled twice before, thought the boy was tricking them again, and nobody came. The boy learned that no one believes a liar, even when he tells the truth.'),
  -- 6
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 1, 'One bright autumn day, a family of ants was bustling about in the warm sunshine, drying out the grain they had stored up during the summer.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 2, 'A starving grasshopper, his fiddle under his arm, came up and humbly begged for a bite to eat.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 3, '"What!" cried the ants in surprise, "haven''t you stored anything away for the winter? What in the world were you doing all last summer?"'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 4, '"I didn''t have time to store any food," complained the grasshopper; "I was so busy making music that before I knew it the summer was gone."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 5, 'The ants shrugged their shoulders. "Making music, were you?" they said. "Then it is best to work and save, so winter never catches you hungry."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a16', 6, 'The grasshopper thought carefully, and from that day on he learned to save a little for the days ahead.'),
  -- 7
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 1, 'One hot summer''s day a fox was strolling through an orchard till he came to a bunch of grapes just ripening on a vine which had been trained over a lofty branch.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 2, '"Just the thing to quench my thirst," he said. Drawing back a few paces, he took a run and a jump, and just missed the bunch.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 3, 'Turning round again with a One, Two, Three, he jumped up, but with no greater success.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 4, 'Again and again he tried after the tempting morsel, but at last had to give it up.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 5, 'He walked away with his nose in the air, saying, "I am sure they are sour."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a17', 6, 'It is easy to despise what you cannot get.'),
  -- 8
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 1, 'A wolf found great difficulty in getting at the sheep owing to the vigilance of the shepherd and his dogs.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 2, 'But one day he found the skin of a sheep that had been flayed and thrown aside. He put it on over his own pelt and strolled down among the sheep.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 3, 'The lamb that belonged to the sheep whose skin the wolf was wearing began to follow the wolf in the sheep''s clothing.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 4, 'For a time the wolf fooled the flock, hiding his true self beneath the woolly disguise.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 5, 'But one evening the shepherd came into the fold and, looking closely, saw the sharp eyes beneath the wool.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a18', 6, 'Appearances can be very deceiving.'),
  -- 9
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 1, 'There was once a Countryman who possessed the most wonderful goose you can imagine, for every day when he visited the nest, the goose had laid a beautiful, glittering, golden egg.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 2, 'The Countryman took the eggs to market and soon began to get rich.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 3, 'But it was not long before he grew impatient with the goose because she gave him only a single golden egg a day. He was not getting rich fast enough.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 4, 'Then one day a greedy idea came to him: he thought he could get all the golden eggs at once from inside the goose.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 5, 'But when he looked, there were no eggs inside at all, and now his wonderful goose could lay no more.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a19', 6, 'Those who have plenty want more and so lose all they have.'),
  -- 10
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 1, 'An old man had sons who were always quarreling. To teach them a lesson, he asked his servants to bring in a bundle of sticks tied together, and said to his eldest son: "Break it."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 2, 'The son strained and strained, but with all his efforts was unable to break the bundle. The other sons also tried, but none of them was successful.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 3, '"Untie the bundle," said the father, "and each of you take a stick." When they had done so, he called out to them: "Now, break," and each stick snapped easily.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 4, '"You see my meaning," said their father.'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 5, '"Union gives strength."'),
  ('a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a20', 6, 'The sons learned a valuable lesson about working together.');
