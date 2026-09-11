import { createServiceClient } from '@childrens-stories/database';
import Link from 'next/link';
import type { Story } from '@childrens-stories/types';

export const revalidate = 0;

export default async function AdminDashboard() {
  const db = createServiceClient();
  if (!db) {
    return (
      <div className="container">
        <p className="error">
          Supabase is not configured. Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY.
        </p>
      </div>
    );
  }

  const { data: stories, error } = await db
    .from('stories')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    return (
      <div className="container">
        <p className="error">Error loading stories: {error.message}</p>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="header">
        <h1>Content Library</h1>
        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <Link href="/stories/new" className="button primary">
            + Add New Story
          </Link>
          <form action="/logout" method="post">
            <button type="submit" className="button secondary">
              Sign out
            </button>
          </form>
        </div>
      </header>

      <div className="card">
        <table className="table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Status</th>
              <th>Ages</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {(stories as Story[] | null)?.map((story) => (
              <tr key={story.id}>
                <td>
                  <strong>{story.title}</strong>
                  <div className="meta-text">{story.reading_time_minutes} min read</div>
                </td>
                <td>
                  <span className={`badge ${story.status}`}>{story.status}</span>
                </td>
                <td>
                  {story.age_min} - {story.age_max}
                </td>
                <td>
                  <Link href={`/stories/${story.id}/edit`} className="button secondary small">
                    Edit
                  </Link>
                </td>
              </tr>
            ))}
            {(!stories || stories.length === 0) && (
              <tr>
                <td colSpan={4} className="empty-state">
                  No stories found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
