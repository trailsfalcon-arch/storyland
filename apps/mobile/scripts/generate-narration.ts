import fs from 'fs';
import path from 'path';
import { STORIES } from './stories-data';

const ELEVENLABS_API_KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = 'pNInz6obpgDQGcFmaJgB'; // Adam
const ASSETS_DIR = path.join(__dirname, '../assets/narration');

const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function generateNarration() {
  if (!ELEVENLABS_API_KEY) {
    console.error('Error: ELEVENLABS_API_KEY environment variable is missing.');
    process.exit(1);
  }

  if (!fs.existsSync(ASSETS_DIR)) {
    fs.mkdirSync(ASSETS_DIR, { recursive: true });
  }

  let count = 0;
  const total = STORIES.reduce((acc, story) => acc + story.sections.length, 0);

  for (const story of STORIES) {
    const storyDir = path.join(ASSETS_DIR, story.id);
    if (!fs.existsSync(storyDir)) {
      fs.mkdirSync(storyDir, { recursive: true });
    }

    for (const section of story.sections) {
      count++;
      const filePath = path.join(storyDir, `section-${section.sequence}.mp3`);

      if (fs.existsSync(filePath)) {
        console.log(`[${count}/${total}] ${story.id} / section-${section.sequence} ✓ (Skipping, already exists)`);
        continue;
      }

      console.log(`[${count}/${total}] Generating ${story.id} / section-${section.sequence}...`);

      try {
        const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'xi-api-key': ELEVENLABS_API_KEY,
          },
          body: JSON.stringify({
            text: section.text,
            model_id: 'eleven_multilingual_v2',
            voice_settings: {
              stability: 0.65,
              similarity_boost: 0.78,
              style: 0.45,
            },
          }),
        });

        if (!response.ok) {
          throw new Error(`API error: ${response.status} ${response.statusText}`);
        }

        const buffer = await response.arrayBuffer();
        fs.writeFileSync(filePath, Buffer.from(buffer));
        console.log(`[${count}/${total}] ${story.id} / section-${section.sequence} ✓`);
        
        await delay(500); // Rate limiting
      } catch (error) {
        console.error(`Error generating ${story.id} / section-${section.sequence}:`, error);
      }
    }
  }
}

generateNarration().catch(console.error);
