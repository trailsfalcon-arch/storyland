import type { Story } from '@childrens-stories/types';

type Props = {
  story?: Story;
  action: (formData: FormData) => Promise<void>;
  cancelHref: string;
};

export function StoryForm({ story, action, cancelHref }: Props) {
  return (
    <form action={action}>
      {story && <input type="hidden" name="id" value={story.id} />}
      {story && <input type="hidden" name="status" value={story.status} />}

      <div className="form-group">
        <label className="form-label" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          className="form-input"
          defaultValue={story?.title}
          required
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="short_description">
          Short Description
        </label>
        <textarea
          id="short_description"
          name="short_description"
          className="form-textarea"
          defaultValue={story?.short_description}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="moral">
          The Moral
        </label>
        <input
          id="moral"
          name="moral"
          type="text"
          className="form-input"
          defaultValue={story?.moral}
        />
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="lesson">
          Lesson
        </label>
        <input
          id="lesson"
          name="lesson"
          type="text"
          className="form-input"
          defaultValue={story?.lesson}
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label" htmlFor="age_min">
            Min Age
          </label>
          <input
            id="age_min"
            name="age_min"
            type="number"
            className="form-input"
            defaultValue={story?.age_min ?? 4}
            min={1}
            max={18}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="age_max">
            Max Age
          </label>
          <input
            id="age_max"
            name="age_max"
            type="number"
            className="form-input"
            defaultValue={story?.age_max ?? 8}
            min={1}
            max={18}
            required
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="reading_time_minutes">
            Est. Reading Time (min)
          </label>
          <input
            id="reading_time_minutes"
            name="reading_time_minutes"
            type="number"
            className="form-input"
            defaultValue={story?.reading_time_minutes ?? 5}
            min={1}
            required
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label" htmlFor="cover_image">
          Cover Image URL
        </label>
        <input
          id="cover_image"
          name="cover_image"
          type="url"
          className="form-input"
          defaultValue={story?.cover_image ?? ''}
        />
      </div>

      <div className="form-group">
        <label className="form-label">
          <input type="checkbox" name="featured" defaultChecked={story?.featured} /> Featured
        </label>
      </div>

      <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
        <a href={cancelHref} className="button secondary">
          Cancel
        </a>
        <button type="submit" name="intent" value="draft" className="button secondary">
          Save as Draft
        </button>
        <button type="submit" name="intent" value="publish" className="button primary">
          Publish Story
        </button>
      </div>
    </form>
  );
}
