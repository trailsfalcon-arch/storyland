import { createStory } from '../actions';
import { StoryForm } from '../StoryForm';

export default function NewStoryPage() {
  return (
    <div className="container">
      <header className="header">
        <h1>Create New Story</h1>
      </header>
      <div className="card" style={{ padding: '2rem' }}>
        <StoryForm action={createStory} cancelHref="/" />
      </div>
    </div>
  );
}
