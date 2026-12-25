export type LanguageCode =
  | 'tr'
  | 'en'
  | 'ar'
  | 'de'
  | 'fr'
  | 'es'
  | 'ru'
  | 'id'
  | 'ur'
  | 'bs';

export type CommentStatus = 'pending' | 'approved' | 'hidden';

export interface SiteSettings {
  siteName: string;
  siteTagline: string;
  defaultLanguage: LanguageCode;
  commentsEnabled: boolean;
  adsenseEnabled: boolean;
  adsensePublisherId: string;
  adsenseSlotHome: string;
  adsenseSlotReader: string;
  adsenseSlotFooter: string;
  adsTxt: string;
  youtubeUrl: string;
}

export interface VisitorComment {
  id: string;
  authorName: string;
  text: string;
  surahNumber: number;
  language: LanguageCode;
  status: CommentStatus;
  createdAtMs: number;
}

export interface DailyAnalytics {
  date: string;
  views: number;
  audioPlays: number;
  surahOpens: number;
}

export interface SurahStat {
  surahNumber: number;
  opens: number;
  audioPlays: number;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteName: 'Tilavet',
  siteTagline: '',
  defaultLanguage: 'tr',
  commentsEnabled: true,
  adsenseEnabled: true,
  adsensePublisherId: 'ca-pub-1640961097536600',
  adsenseSlotHome: '',
  adsenseSlotReader: '',
  adsenseSlotFooter: '',
  adsTxt: 'google.com, pub-1640961097536600, DIRECT, f08c47fec0942fa0',
  youtubeUrl: '',
};

export const ADSENSE_PUB_REGEX = /^$|^ca-pub-[0-9]{10,20}$/;
export const ADSENSE_SLOT_REGEX = /^$|^[0-9]{5,20}$/;
export const YOUTUBE_URL_REGEX =
  /^$|^https:\/\/(www\.)?(youtube\.com|youtu\.be)\/.{1,150}$/;
