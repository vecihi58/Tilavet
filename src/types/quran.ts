export type AppRoute =
  | 'home'
  | 'surahs'
  | 'juz'
  | 'prophets'
  | 'hadiths'
  | 'reciters'
  | 'adhan'
  | 'esmadua'
  | 'calendar'
  | 'search'
  | 'bookmarks'
  | 'reader'
  | 'admin'
  | 'privacy'
  | 'terms'
  | 'about'
  | 'contact';

export type ReadingLayout = 'verse' | 'mushaf';

export type RepeatMode = 'off' | 'ayah' | 'surah';

export type AudioPhase = 'arabic' | 'translation';

export type RevelationType = 'Mekkî' | 'Medenî';

export type TranslationEditionId =
  | 'tr.diyanet'
  | 'tr.vakfi'
  | 'tr.yazir'
  | 'tr.ates'
  | 'en.sahih'
  | 'ar.muyassar'
  | 'de.bubenheim'
  | 'fr.hamidullah'
  | 'es.cortes'
  | 'ru.kuliev'
  | 'id.indonesian'
  | 'ur.jalandhry'
  | 'bs.korkut';

export type ReciterEditionId =
  | 'ar.alafasy'
  | 'ar.husary'
  | 'ar.abdulbasitmurattal'
  | 'ar.minshawi'
  | 'ar.mahermuaiqly'
  | 'ar.abdurrahmaansudais'
  | 'ar.shaatree'
  | 'ar.saoodshuraym'
  | 'ar.hudhaify'
  | 'ar.ahmedajamy'
  | 'ar.hanirifai'
  | 'ar.muhammadjibreel';

export interface SurahMeta {
  number: number;
  nameTr: string;
  nameAr: string;
  meaningTr: string;
  ayahCount: number;
  revelationType: RevelationType;
  juzStart: number;
}

export interface JuzMeta {
  number: number;
  surahNumber: number;
  ayahNumber: number;
  surahNameTr: string;
}

export interface CombinedAyah {
  globalNumber: number;
  numberInSurah: number;
  juz: number;
  page: number;
  sajda: boolean;
  arabic: string;
  transliteration: string;
  translation: string;
  audioArabic: string;
  audioArabicFallback?: string;
  audioTranslation?: string;
}

export interface SurahContent {
  number: number;
  nameAr: string;
  nameTr: string;
  meaningTr: string;
  ayahCount: number;
  revelationType: RevelationType;
  translationEdition: TranslationEditionId;
  reciterEdition: ReciterEditionId;
  ayahs: CombinedAyah[];
}

export interface ReciterOption {
  id: ReciterEditionId;
  name: string;
  style: string;
}

export interface TranslationOption {
  id: TranslationEditionId;
  name: string;
  shortName: string;
}

export interface BookmarkItem {
  id: string;
  surahNumber: number;
  surahNameTr: string;
  ayahNumber: number;
  arabicSnippet: string;
  translationSnippet: string;
  createdAt: number;
}

export interface ReadingProgress {
  surahNumber: number;
  surahNameTr: string;
  ayahNumber: number;
  totalAyahs: number;
  updatedAt: number;
}

export interface ReaderSettings {
  reciter: ReciterEditionId;
  translation: TranslationEditionId;
  showTransliteration: boolean;
  showTranslation: boolean;
  playTranslationAfterArabic: boolean;
  arabicFontSize: number;
  translationFontSize: number;
  layout: ReadingLayout;
  repeatMode: RepeatMode;
  playbackRate: number;
  darkMode: boolean;
}
