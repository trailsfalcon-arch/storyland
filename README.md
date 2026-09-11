# Storyland — Beautiful stories. Wonderful lessons.

A polished children's storybook app (Android-first, Expo/React Native). **v0 is intentionally
simple: no login, no backend.** You open the app, pick an age, and read/listen to a curated
library of illustrated classic fables. Accounts, progress sync, and AI generation come later —
once the core reading experience is proven.

## What's in v0 (the mobile app)

- **10 original retellings** of public-domain fables, bundled locally (`apps/mobile/src/data/stories.ts`) — the app runs fully offline.
- **10 custom AI-generated illustrations** in one consistent painterly storybook style (`apps/mobile/assets/illustrations/`).
- **Onboarding → Home shelf → Story detail → Reader → Completion.** No account required.
- **Narration** via on-device text-to-speech (`expo-speech`), with auto page-advance.
- **Claymorphism design system**: Fredoka + Nunito type, warm palette, soft clay shadows, spring-squish presses, drifting background blobs, page cross-fades.
- **On-device progress**: chosen age, finished stories, last-read story, and page position are saved with AsyncStorage.

### Core loop
Onboarding (pick age) → Home → tap a story → Read or Listen → paged reader with narration → Completion (lesson recap + suggested next story).

## Run it

```sh
cd apps/mobile
npm install          # if not already installed from repo root
npx expo start
```

Press `a` for an Android emulator, or scan the QR code with **Expo Go**.

> Requires the Expo SDK 56 toolchain. Node 18+.

From the repo root:

- `npm run dev` starts **web** on port 3000 and **admin** on port 3001.
- Mobile is started separately with `npx expo start` from `apps/mobile`.

## Build for Android (Google Play)

```sh
cd apps/mobile
npm install -g eas-cli
eas build -p android --profile production
```

App id: `com.storyland.app`.

## Project structure (mobile)

```
apps/mobile/
  App.tsx                     # font loading + providers + navigator
  src/
    context/AppContext.tsx    # age + reading progress (AsyncStorage)
    data/stories.ts           # the 10 bundled stories (single source of truth)
    data/illustrations.ts     # static require() map of cover art
    theme/theme.ts            # claymorphism design tokens
    components/                # Press (squish), FloatingBlobs, StoryCard
    screens/                   # Onboarding, Home, StoryDetail, StoryReader, Complete
    navigation/AppNavigator.tsx
  assets/illustrations/       # 10 painterly covers
```

## Deliberately deferred (not in v0)

These exist in the wider repo/spec but are **intentionally out of the v0 mobile build**, per the
"keep it simple, prove the core first" strategy:

- Parent accounts / login / child profiles (Supabase auth)
- Parent dashboard, badges economy, streaks, subscriptions (RevenueCat)
- Live AI generation in the child-facing app
- Full web SEO pages

The `apps/web`, `apps/admin`, `supabase/`, and `packages/` folders remain in the repo as the
foundation for those later phases, but the shippable, testable product right now is
`apps/mobile`.

Admin (`http://localhost:3001`) is gated by `ADMIN_API_SECRET` and uses the Supabase service
role for draft/publish writes.

## Next steps

1. Test the reading experience with real kids; measure completion + repeat opens.
2. Only then layer back accounts + a paywall (parent is the buyer), and the AI layer behind server-side safety checks.
