import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY_AGE = '@storyland_age';
const STORAGE_KEY_READ_STORIES = '@storyland_read_stories';
const STORAGE_KEY_LAST_READ = '@storyland_last_read';
const STORAGE_KEY_PAGES = '@storyland_page_progress';

type PageProgress = Record<string, number>;

type AppState = {
  hydrated: boolean;
  age: number | null;
  setAge: (age: number) => void;

  readStoryIds: string[];
  markRead: (storyId: string) => void;
  isRead: (storyId: string) => boolean;

  lastReadStoryId: string | null;
  setLastRead: (storyId: string) => void;

  pageByStoryId: PageProgress;
  setPageIndex: (storyId: string, index: number) => void;
  getPageIndex: (storyId: string) => number;
  clearPageIndex: (storyId: string) => void;
};

const AppContext = createContext<AppState | undefined>(undefined);

const parsePageProgress = (raw: string | null): PageProgress => {
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const out: PageProgress = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof key === 'string' && typeof value === 'number' && Number.isFinite(value) && value >= 0) {
        out[key] = Math.floor(value);
      }
    }
    return out;
  } catch {
    return {};
  }
};

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hydrated, setHydrated] = useState(false);
  const [age, setAgeState] = useState<number | null>(null);
  const [readStoryIds, setReadStoryIds] = useState<string[]>([]);
  const [lastReadStoryId, setLastReadStoryId] = useState<string | null>(null);
  const [pageByStoryId, setPageByStoryId] = useState<PageProgress>({});

  useEffect(() => {
    (async () => {
      try {
        const [savedAge, savedReadStories, savedLastRead, savedPages] = await Promise.all([
          AsyncStorage.getItem(STORAGE_KEY_AGE),
          AsyncStorage.getItem(STORAGE_KEY_READ_STORIES),
          AsyncStorage.getItem(STORAGE_KEY_LAST_READ),
          AsyncStorage.getItem(STORAGE_KEY_PAGES),
        ]);

        if (savedAge) {
          const parsedAge = parseInt(savedAge, 10);
          if (!Number.isNaN(parsedAge)) setAgeState(parsedAge);
        }
        if (savedReadStories) {
          const arr = JSON.parse(savedReadStories);
          if (Array.isArray(arr)) {
            setReadStoryIds(arr.filter((x): x is string => typeof x === 'string'));
          }
        }
        if (savedLastRead) setLastReadStoryId(savedLastRead);
        setPageByStoryId(parsePageProgress(savedPages));
      } catch (e) {
        console.warn('Failed to load reading progress from storage', e);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  const setAge = (newAge: number) => {
    setAgeState(newAge);
    AsyncStorage.setItem(STORAGE_KEY_AGE, String(newAge)).catch(() => {});
  };

  const markRead = (id: string) => {
    setReadStoryIds((prev) => {
      if (prev.includes(id)) return prev;
      const updated = [...prev, id];
      AsyncStorage.setItem(STORAGE_KEY_READ_STORIES, JSON.stringify(updated)).catch(() => {});
      return updated;
    });
  };

  const setLastRead = (id: string) => {
    setLastReadStoryId(id);
    AsyncStorage.setItem(STORAGE_KEY_LAST_READ, id).catch(() => {});
  };

  const persistPages = (next: PageProgress) => {
    AsyncStorage.setItem(STORAGE_KEY_PAGES, JSON.stringify(next)).catch(() => {});
  };

  const setPageIndex = (storyId: string, index: number) => {
    setPageByStoryId((prev) => {
      if (prev[storyId] === index) return prev;
      const updated = { ...prev, [storyId]: index };
      persistPages(updated);
      return updated;
    });
  };

  const getPageIndex = (storyId: string) => pageByStoryId[storyId] ?? 0;

  const clearPageIndex = (storyId: string) => {
    setPageByStoryId((prev) => {
      if (!(storyId in prev)) return prev;
      const updated = { ...prev };
      delete updated[storyId];
      persistPages(updated);
      return updated;
    });
  };

  const value = useMemo<AppState>(
    () => ({
      hydrated,
      age,
      setAge,
      readStoryIds,
      markRead,
      isRead: (id) => readStoryIds.includes(id),
      lastReadStoryId,
      setLastRead,
      pageByStoryId,
      setPageIndex,
      getPageIndex,
      clearPageIndex,
    }),
    [hydrated, age, readStoryIds, lastReadStoryId, pageByStoryId]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useApp = (): AppState => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
};
