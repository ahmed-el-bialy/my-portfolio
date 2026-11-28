import { useQuery } from '@tanstack/react-query';
import { AHMED_CONFIG } from '../data/config';

export interface YouTubeChannelProfile {
  handle: string;
  title: string;
  channelUrl: string;
  avatarUrl: string | null;
  directAvatarUrl: string | null;
  fallback: boolean;
  fetchedAt?: string;
}

const STORAGE_KEY_PREFIX = 'ahmed_youtube_channel_v1_';

const normalizeHandle = (handle: string): string => {
  const clean = (handle || '@4thWallHQ').trim();
  return clean.startsWith('@') ? clean : `@${clean}`;
};

const DEFAULT_CHANNEL_PROFILE = (handle: string): YouTubeChannelProfile => {
  const normalized = normalizeHandle(handle);
  return {
    handle: normalized,
    title: AHMED_CONFIG.socialBranding.youtubeChannelName || 'Fourth Wall',
    channelUrl: AHMED_CONFIG.socials.youtube,
    avatarUrl: null,
    directAvatarUrl: null,
    fallback: true,
  };
};

export async function fetchYouTubeChannelProfile(
  handle: string = '@4thWallHQ',
  forceRefresh: boolean = false
): Promise<YouTubeChannelProfile> {
  const normalized = normalizeHandle(handle);
  const storageKey = `${STORAGE_KEY_PREFIX}${normalized.toLowerCase()}`;

  try {
    const res = await fetch(
      `/api/youtube/channel?handle=${encodeURIComponent(normalized)}${forceRefresh ? '&refresh=1' : ''}`
    );
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const json = await res.json();
    if (json && json.success) {
      const profile: YouTubeChannelProfile = {
        handle: json.handle || normalized,
        title: json.title || 'Fourth Wall',
        channelUrl: json.channelUrl || AHMED_CONFIG.socials.youtube,
        avatarUrl: typeof json.avatarUrl === 'string' ? json.avatarUrl : null,
        directAvatarUrl: typeof json.directAvatarUrl === 'string' ? json.directAvatarUrl : null,
        fallback: Boolean(json.fallback),
        fetchedAt: json.fetchedAt,
      };

      if (typeof window !== 'undefined' && profile.avatarUrl) {
        try {
          localStorage.setItem(
            storageKey,
            JSON.stringify({ timestamp: Date.now(), data: profile })
          );
        } catch {}
      }
      return profile;
    }
  } catch {}

  if (typeof window !== 'undefined') {
    try {
      const cached = localStorage.getItem(storageKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed?.data) return parsed.data;
      }
    } catch {}
  }

  return DEFAULT_CHANNEL_PROFILE(normalized);
}

export function useYouTubeChannelProfile(handle: string = '@4thWallHQ') {
  const normalized = normalizeHandle(handle);
  return useQuery<YouTubeChannelProfile>({
    queryKey: ['youtube-channel', normalized.toLowerCase()],
    queryFn: () => fetchYouTubeChannelProfile(normalized),
    staleTime: 1000 * 60 * 30,
    refetchOnWindowFocus: false,
    placeholderData: () => {
      if (typeof window !== 'undefined') {
        try {
          const cached = localStorage.getItem(`${STORAGE_KEY_PREFIX}${normalized.toLowerCase()}`);
          if (cached) {
            const parsed = JSON.parse(cached);
            if (parsed?.data) return parsed.data;
          }
        } catch {}
      }
      return DEFAULT_CHANNEL_PROFILE(normalized);
    },
  });
}
