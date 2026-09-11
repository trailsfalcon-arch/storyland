import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { AIService } from '../../../lib/ai/AIService';
import { isAdminRequest } from '../../../lib/auth';

export async function POST(request: NextRequest) {
  try {
    const provided = request.headers.get('x-admin-secret');
    const cookie = request.cookies.get('storyland_admin')?.value;

    if (!(await isAdminRequest(provided, cookie))) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { topic, minAge, maxAge, moralFocus } = body;

    if (!topic || !minAge || !maxAge) {
      return NextResponse.json(
        { error: 'Missing required parameters: topic, minAge, maxAge' },
        { status: 400 }
      );
    }

    const generatedStory = await AIService.generateStory({
      topic,
      minAge,
      maxAge,
      moralFocus,
    });

    return NextResponse.json(generatedStory);
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Error generating story:', error);
    return NextResponse.json(
      { error: 'Failed to generate story', details: message },
      { status: 500 }
    );
  }
}
