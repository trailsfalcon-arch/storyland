import { notFound } from 'next/navigation';
import { createServiceClient } from '@childrens-stories/database';
import type { Story } from '@childrens-stories/types';
import { updateStory } from '../../actions';
import { StoryForm } from '../../StoryForm';

export const revalidate = 0;

export default async function EditStoryPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const db = createServiceClient();
  if (!db) {
    return (
      <div className="container">
        <p className="error">Supabase is not configured.</p>
      </div>
    );
  }

  const { data, error } = await db.from('stories').select('*').eq('id', id).maybeSingle();
  if (error || !data) notFound();

  return (
    <div className="container">
      <header className="header">
        <h1>Edit Story</h1>
      </header>
      <div className="card" style={{ padding: '2rem' }}>
        <StoryForm story={data as Story} action={updateStory} cancelHref="/" />
      </div>
    </div>
  );
}
