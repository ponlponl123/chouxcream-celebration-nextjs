export const CDN_BASE = "https://static.ponlponl123.com";
export const VIDEO_BASE = `${CDN_BASE}/h.264/chouxproject`;
export const RECAP_2026_BASE = `${CDN_BASE}/images/private/chouxcreamii/recap/2026`;
export const THUMB_BASE = `${RECAP_2026_BASE}/thumbnails/jpg`;
export const EVENT_BASE = `${RECAP_2026_BASE}/events`;

export const thumbUrl = (file: string) => `${THUMB_BASE}/${file}`;
export const eventUrl = (file: string) => `${EVENT_BASE}/${file}`;
export const videoUrl = (path: string) => `${VIDEO_BASE}/${path}`;
