'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';
import { createServiceClient } from '@childrens-stories/database';
import { ADMIN_COOKIE, adminSecret } from '../../lib/auth';

async function assertAdmin() {
  const secret = adminSecret();
  if (!secret) throw new Error('ADMIN_API_SECRET is not configured');
  const jar = await cookies();
  if (jar.get(ADMIN_COOKIE)?.value !== secret) {
    redirect('/login');
  }
}

const slugify = (title: string) =>
  title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80) || 'story';

function readStoryFields(formData: FormData) {
  const title = String(formData.get('title') || '').trim();
  const short_description = String(formData.get('short_description') || '').trim();
  const moral = String(formData.get('moral') || '').trim();
  const lesson = String(formData.get('lesson') || '').trim();
  const cover_image = String(formData.get('cover_image') || '').trim() || null;
  const age_min = Number(formData.get('age_min'));
  const age_max = Number(formData.get('age_max'));
  const reading_time_minutes = Number(formData.get('reading_time_minutes'));
  const status = String(formData.get('status') || 'draft');
  const featured = formData.get('featured') === 'on';

  if (!title) throw new Error('Title is required');
  if (!Number.isFinite(age_min) || !Number.isFinite(age_max)) {
    throw new Error('Ages must be numbers');
  }
  if (!Number.isFinite(reading_time_minutes)) {
    throw new Error('Reading time must be a number');
  }

  return {
    title,
    short_description,
    moral,
    lesson,
    cover_image,
    age_min,
    age_max,
    reading_time_minutes,
    status: status === 'published' ? 'published' : 'draft',
    featured,
  };
}

export async function createStory(formData: FormData) {
  await assertAdmin();
  const db = createServiceClient();
  if (!db) throw new Error('Supabase service role is not configured');

  const fields = readStoryFields(formData);
  const publish = String(formData.get('intent') || '') === 'publish';
  const { error } = await db.from('stories').insert({
    ...fields,
    slug: `${slugify(fields.title)}-${Date.now().toString(36)}`,
    status: publish ? 'published' : 'draft',
  });

  if (error) throw new Error(error.message);
  revalidatePath('/');
  redirect('/');
}

export async function updateStory(formData: FormData) {
  await assertAdmin();
  const db = createServiceClient();
  if (!db) throw new Error('Supabase service role is not configured');

  const id = String(formData.get('id') || '');
  if (!id) throw new Error('Missing story id');

  const fields = readStoryFields(formData);
  const publish = String(formData.get('intent') || '') === 'publish';
  const { error } = await db
    .from('stories')
    .update({
      ...fields,
      status: publish ? 'published' : 'draft',
      updated_at: new Date().toISOString(),
    })
    .eq('id', id);

  if (error) throw new Error(error.message);
  revalidatePath('/');
  revalidatePath(`/stories/${id}/edit`);
  redirect('/');
}
