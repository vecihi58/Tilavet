import { getSurahMeta } from '../data/surahs';
import type {
  CombinedAyah,
  ReciterEditionId,
  SurahContent,
  TranslationEditionId,
} from '../types/quran';

interface ApiAyah {
  number: number;
  text: string;
  numberInSurah: number;
  juz: number;
  page: number;
  sajda?: boolean | { id?: number };
  audio?: string;
  audioSecondary?: string[];
}

interface ApiSurahEdition {
  number: number;
  name: string;
  ayahs: ApiAyah[];
  edition?: {
    identifier: string;
  };
}

interface ApiMultiEditionResponse {
  code: number;
  status: string;
  data: ApiSurahEdition[];
}

const API_BASE = 'https://api.alquran.cloud/v1';

// Cache keyed by `${surahNumber}|${translation}|${reciter}`
const surahCache = new Map<string, SurahContent>();

// Clean Bismillah prefix from ayah 1 for surahs 2..114 (except 9) because
// the reader renders Bismillah as a centered calligraphic opening line.
const BISMILLAH_REGEX =
  /^\uFEFF?\s*بِسْمِ\s+ٱ?للَّهِ\s+ٱ?لرَّحْمَٰنِ\s+ٱ?لرَّحِيمِ\s*/u;

function cleanArabicText(
  raw: string,
  surahNumber: number,
  numberInSurah: number
): string {
  const withoutBom = raw.replace(/^\uFEFF/, '').trim();
  if (surahNumber !== 1 && surahNumber !== 9 && numberInSurah === 1) {
    const stripped = withoutBom.replace(BISMILLAH_REGEX, '').trim();
    if (stripped.length > 0) {
      return stripped;
    }
    // Fallback: remove first 4 whitespace-separated tokens only if they match Bismillah start
    const parts = withoutBom.split(/\s+/);
    if (parts.length > 4 && parts[0].includes('بِسْمِ')) {
      return parts.slice(4).join(' ').trim();
    }
  }
  return withoutBom;
}

export async function fetchSurahContent(
  surahNumber: number,
  translation: TranslationEditionId,
  reciter: ReciterEditionId,
  signal?: AbortSignal
): Promise<SurahContent> {
  const cacheKey = `${surahNumber}|${translation}|${reciter}`;
  const cached = surahCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const editions = [
    'quran-uthmani',
    'tr.transliteration',
    translation,
    reciter,
    'tr.vakfi-audio',
  ].join(',');

  const response = await fetch(`${API_BASE}/surah/${surahNumber}/editions/${editions}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Sure verileri alınamadı. Lütfen bağlantınızı kontrol edin.');
  }

  const json = (await response.json()) as ApiMultiEditionResponse;
  if (json.code !== 200 || !Array.isArray(json.data) || json.data.length < 4) {
    throw new Error('Beklenmeyen veri biçimi alındı.');
  }

  const arabicEdition = json.data[0];
  const transliterationEdition = json.data[1];
  const translationEditionData = json.data[2];
  const reciterEditionData = json.data[3];
  const trAudioEdition = json.data[4];

  const meta = getSurahMeta(surahNumber);

  const ayahs: CombinedAyah[] = arabicEdition.ayahs.map((ayah, idx) => {
    const translit = transliterationEdition?.ayahs?.[idx]?.text ?? '';
    const meal = translationEditionData?.ayahs?.[idx]?.text ?? '';
    const audioObj = reciterEditionData?.ayahs?.[idx];
    const trAudioObj = trAudioEdition?.ayahs?.[idx];

    const audioArabic =
      audioObj?.audio ??
      `https://cdn.islamic.network/quran/audio/128/${reciter}/${ayah.number}.mp3`;
    const audioArabicFallback =
      audioObj?.audioSecondary?.[0] ??
      `https://cdn.islamic.network/quran/audio/64/${reciter}/${ayah.number}.mp3`;

    return {
      globalNumber: ayah.number,
      numberInSurah: ayah.numberInSurah,
      juz: ayah.juz,
      page: ayah.page,
      sajda: Boolean(ayah.sajda),
      arabic: cleanArabicText(ayah.text, surahNumber, ayah.numberInSurah),
      transliteration: translit.replace(/^\uFEFF/, '').trim(),
      translation: meal.replace(/^\uFEFF/, '').trim(),
      audioArabic,
      audioArabicFallback,
      audioTranslation: trAudioObj?.audio || undefined,
    };
  });

  const content: SurahContent = {
    number: meta.number,
    nameAr: meta.nameAr,
    nameTr: meta.nameTr,
    meaningTr: meta.meaningTr,
    ayahCount: meta.ayahCount,
    revelationType: meta.revelationType,
    translationEdition: translation,
    reciterEdition: reciter,
    ayahs,
  };

  surahCache.set(cacheKey, content);
  return content;
}

export const BISMILLAH_ARABIC = 'بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
export const BISMILLAH_TRANSLATION =
  'Rahmân ve Rahîm olan Allah’ın adıyla.';

export function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export interface VerseSearchMatch {
  surahNumber: number;
  ayahNumber: number;
  surahNameTr: string;
  surahNameAr: string;
  text: string;
}

interface ApiSearchResponse {
  code: number;
  data?: {
    count: number;
    matches: Array<{
      text: string;
      numberInSurah: number;
      surah: { number: number };
    }>;
  };
}

export async function searchQuranVerses(
  queryText: string,
  edition: TranslationEditionId,
  signal?: AbortSignal
): Promise<VerseSearchMatch[]> {
  const trimmed = queryText.trim();
  if (trimmed.length < 2) return [];

  const response = await fetch(
    `${API_BASE}/search/${encodeURIComponent(trimmed)}/all/${edition}`,
    { signal }
  );

  if (!response.ok) {
    if (response.status === 404) return [];
    throw new Error('Arama sırasında bir sorun oluştu.');
  }

  const json = (await response.json()) as ApiSearchResponse;
  const rawMatches = json.data?.matches ?? [];
  const seen = new Set<string>();
  const results: VerseSearchMatch[] = [];

  for (const m of rawMatches) {
    const key = `${m.surah.number}:${m.numberInSurah}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const meta = getSurahMeta(m.surah.number);
    results.push({
      surahNumber: m.surah.number,
      ayahNumber: m.numberInSurah,
      surahNameTr: meta.nameTr,
      surahNameAr: meta.nameAr,
      text: m.text.replace(/^\uFEFF/, '').trim(),
    });
    if (results.length >= 40) break;
  }

  return results;
}
