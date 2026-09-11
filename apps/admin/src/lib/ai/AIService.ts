export interface GenerateStoryParams {
  topic: string;
  minAge: number;
  maxAge: number;
  moralFocus?: string;
}

export interface GeneratedStoryResponse {
  title: string;
  short_description: string;
  lesson: string;
  moral: string;
  sections: Array<{
    sequence: number;
    text: string;
  }>;
  questions: Array<{
    question: string;
    options: string[];
    correct_answer: string;
    explanation: string;
  }>;
}

export class AIService {
  private static SYSTEM_PROMPT = `
You are an expert children's author and educational psychologist.
Your task is to generate a beautiful, safe, and engaging story for children.

CRITICAL SAFETY RULES:
1. No violence, scary situations, or inappropriate language.
2. The language must be age-appropriate for the specified age range.
3. The story must have a clear, positive moral lesson.
4. Output MUST be valid JSON strictly adhering to the schema requested. Do not wrap in markdown blocks.
`;

  static async generateStory(params: GenerateStoryParams): Promise<GeneratedStoryResponse> {
    const prompt = `
Generate a story about: "${params.topic}".
Target Audience: Ages ${params.minAge} to ${params.maxAge}.
${params.moralFocus ? `The core moral focus should be: "${params.moralFocus}".` : ''}

Please return ONLY a JSON object with the following structure:
{
  "title": "Story Title",
  "short_description": "A 1-2 sentence description.",
  "lesson": "A very brief explanation of what the child learned.",
  "moral": "The moral of the story.",
  "sections": [
    { "sequence": 1, "text": "Paragraph 1..." },
    { "sequence": 2, "text": "Paragraph 2..." }
  ],
  "questions": [
    {
      "question": "A multiple choice comprehension question?",
      "options": ["Option A", "Option B", "Option C"],
      "correct_answer": "Option B",
      "explanation": "Why Option B is correct."
    }
  ]
}
    `;

    const apiKey = process.env.AI_PROVIDER_KEY;
    if (apiKey) {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: process.env.AI_MODEL || 'gpt-4o-mini',
          response_format: { type: 'json_object' },
          messages: [
            { role: 'system', content: this.SYSTEM_PROMPT },
            { role: 'user', content: prompt },
          ],
        }),
      });

      if (!response.ok) {
        const detail = await response.text();
        throw new Error(`AI provider error (${response.status}): ${detail.slice(0, 400)}`);
      }

      const data = (await response.json()) as {
        choices?: Array<{ message?: { content?: string } }>;
      };
      const content = data.choices?.[0]?.message?.content;
      if (!content) throw new Error('AI provider returned empty content');
      return JSON.parse(content) as GeneratedStoryResponse;
    }

    return {
      title: `The Little Star and ${params.topic}`,
      short_description: `A gentle story about ${params.topic} for ages ${params.minAge}–${params.maxAge}.`,
      lesson: params.moralFocus
        ? `We learned that ${params.moralFocus}.`
        : `We learned that everyone can help, no matter how small they are.`,
      moral: params.moralFocus || 'Even the smallest light can guide the way.',
      sections: [
        {
          sequence: 1,
          text: `Once upon a time, a kind child began a story about ${params.topic}. The night sky listened quietly.`,
        },
        {
          sequence: 2,
          text: `A small star named Twinkle wanted to help. "I may be little," Twinkle said, "but I can still shine."`,
        },
        {
          sequence: 3,
          text: `Together they practiced patience, kindness, and trying again when things felt hard.`,
        },
        {
          sequence: 4,
          text: `When a lost bird needed a path home, Twinkle sent a tiny, steady beam of light.`,
        },
        {
          sequence: 5,
          text: `The bird found its way, and everyone learned that a small good choice can make a big difference.`,
        },
      ],
      questions: [
        {
          question: `What was this story about?`,
          options: [params.topic, 'A rainy parade', 'A broken bicycle'],
          correct_answer: params.topic,
          explanation: `The story was written about ${params.topic}.`,
        },
      ],
    };
  }
}
