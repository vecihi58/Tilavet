import { useCallback, useEffect, useRef, useState } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import { AdhanView } from './components/AdhanView';
import { AdminPanel } from './components/AdminPanel';
import { AdSenseSlot } from './components/AdSenseSlot';
import { AudioPlayerBar } from './components/AudioPlayerBar';
import { BookmarksView } from './components/BookmarksView';
import { CookieConsentBar } from './components/CookieConsentBar';
import { EsmaDuaView } from './components/EsmaDuaView';
import { HadithsView } from './components/HadithsView';
import { HomeView } from './components/HomeView';
import { LegalPagesView, LEGAL_LABELS } from './components/LegalPagesView';
import { ProphetsView } from './components/ProphetsView';
import { QuranSearchView } from './components/QuranSearchView';
import { ReaderView } from './components/ReaderView';
import { RecitersView } from './components/RecitersView';
import { ReligiousDaysView } from './components/ReligiousDaysView';
import { SurahDirectory } from './components/SurahDirectory';
import { TopBar } from './components/TopBar';
import { ADHANS } from './data/adhans';
import { DUAS } from './data/esmaDua';
import { HADITHS } from './data/hadiths';
import { LANGUAGES, UI_STRINGS, getLanguageMeta } from './data/i18n';
import { PROPHETS } from './data/prophets';
import { RECITER_PROFILES } from './data/reciters';
import { getSurahMeta } from './data/surahs';
import { useLocalStorage } from './hooks/useLocalStorage';
import { auth, testConnection } from './services/firebase';
import { fetchSurahContent } from './services/quranApi';
import {
  loadSiteSettings,
  trackAudioPlay,
  trackSiteVisitOnce,
  trackSurahOpen,
} from './services/siteService';
import type {
  AppRoute,
  AudioPhase,
  BookmarkItem,
  CombinedAyah,
  ReaderSettings,
  ReadingProgress,
  RepeatMode,
  SurahContent,
  TranslationEditionId,
} from './types/quran';
import {
  DEFAULT_SITE_SETTINGS,
  YOUTUBE_URL_REGEX,
  type LanguageCode,
  type SiteSettings,
} from './types/site';

const DEFAULT_SETTINGS: ReaderSettings = {
  reciter: 'ar.alafasy',
  translation: 'tr.diyanet',
  showTransliteration: false,
  showTranslation: true,
  playTranslationAfterArabic: false,
  arabicFontSize: 32,
  translationFontSize: 15,
  layout: 'verse',
  repeatMode: 'off',
  playbackRate: 1,
  darkMode: false,
};

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5];
const REPEAT_ORDER: RepeatMode[] = ['off', 'ayah', 'surah'];

interface AudioTrackState {
  surahNumber: number;
  ayahNumber: number;
  phase: AudioPhase;
  content: SurahContent;
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      if (params.get('sure')) return 'reader';
      if (params.get('peygamber')) return 'prophets';
      if (params.get('hadis')) return 'hadiths';
      if (params.get('kari')) return 'reciters';
      if (params.get('ezan')) return 'adhan';
      if (params.get('dua')) return 'esmadua';
      const sayfa = params.get('sayfa');
      if (sayfa === 'sureler') return 'surahs';
      if (sayfa === 'cuzler') return 'juz';
      if (sayfa === 'peygamberler') return 'prophets';
      if (sayfa === 'hadisler') return 'hadiths';
      if (sayfa === 'kariler') return 'reciters';
      if (sayfa === 'ezan') return 'adhan';
      if (sayfa === 'esma-dua') return 'esmadua';
      if (sayfa === 'dini-gunler') return 'calendar';
      if (sayfa === 'arama') return 'search';
      if (sayfa === 'gizlilik') return 'privacy';
      if (sayfa === 'kullanim-kosullari') return 'terms';
      if (sayfa === 'hakkimizda') return 'about';
      if (sayfa === 'iletisim') return 'contact';
      if (sayfa === 'yonetim') return 'admin';
    } catch {
      // Ignore URL parse errors
    }
    return 'home';
  });
  const [selectedSurah, setSelectedSurah] = useState<number>(() => {
    try {
      const val = Number(new URLSearchParams(window.location.search).get('sure'));
      if (Number.isInteger(val) && val >= 1 && val <= 114) return val;
    } catch {
      // Ignore
    }
    return 1;
  });
  const [targetAyah, setTargetAyah] = useState<number | null>(() => {
    try {
      const val = Number(new URLSearchParams(window.location.search).get('ayet'));
      if (Number.isInteger(val) && val >= 1) return val;
    } catch {
      // Ignore
    }
    return null;
  });
  const [selectedProphetSlug, setSelectedProphetSlug] = useState<string | null>(
    () => {
      try {
        const raw = new URLSearchParams(window.location.search).get('peygamber');
        if (!raw) return null;
        return PROPHETS.some((p) => p.slug === raw) ? raw : null;
      } catch {
        return null;
      }
    }
  );
  const [selectedHadithSlug, setSelectedHadithSlug] = useState<string | null>(
    () => {
      try {
        const raw = new URLSearchParams(window.location.search).get('hadis');
        if (!raw) return null;
        return HADITHS.some((h) => h.slug === raw) ? raw : null;
      } catch {
        return null;
      }
    }
  );
  const [selectedReciterSlug, setSelectedReciterSlug] = useState<string | null>(
    () => {
      try {
        const raw = new URLSearchParams(window.location.search).get('kari');
        if (!raw) return null;
        return RECITER_PROFILES.some((r) => r.slug === raw) ? raw : null;
      } catch {
        return null;
      }
    }
  );
  const [selectedAdhanSlug, setSelectedAdhanSlug] = useState<string | null>(
    () => {
      try {
        const raw = new URLSearchParams(window.location.search).get('ezan');
        if (!raw) return null;
        return ADHANS.some((a) => a.slug === raw) ? raw : null;
      } catch {
        return null;
      }
    }
  );
  const [selectedDuaSlug, setSelectedDuaSlug] = useState<string | null>(() => {
    try {
      const raw = new URLSearchParams(window.location.search).get('dua');
      if (!raw) return null;
      return DUAS.some((d) => d.slug === raw) ? raw : null;
    } catch {
      return null;
    }
  });

  const [readerContent, setReaderContent] = useState<SurahContent | null>(null);
  const [isLoadingSurah, setIsLoadingSurah] = useState(false);
  const [surahError, setSurahError] = useState<string | null>(null);
  const [reloadNonce, setReloadNonce] = useState(0);

  const [siteSettings, setSiteSettings] = useState<SiteSettings>(
    DEFAULT_SITE_SETTINGS
  );
  const [savedLanguage, setSavedLanguage] = useLocalStorage<LanguageCode | null>(
    'tilavet_lang_v1',
    null
  );

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);

  const [settings, setSettings] = useLocalStorage<ReaderSettings>(
    'tilavet_settings_v1',
    DEFAULT_SETTINGS
  );
  const [bookmarks, setBookmarks] = useLocalStorage<BookmarkItem[]>(
    'tilavet_bookmarks_v1',
    []
  );
  const [progress, setProgress] = useLocalStorage<ReadingProgress | null>(
    'tilavet_progress_v1',
    null
  );

  const activeLanguage: LanguageCode =
    savedLanguage ?? siteSettings.defaultLanguage ?? 'tr';
  const langMeta = getLanguageMeta(activeLanguage);
  const strings = UI_STRINGS[activeLanguage] ?? UI_STRINGS.tr;
  const legalLabels = LEGAL_LABELS[activeLanguage] ?? LEGAL_LABELS.tr;

  // Audio playback state
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const usedFallbackRef = useRef(false);
  const pendingAutoPlayRef = useRef<{ surah: number; ayah: number } | null>(null);

  const [track, setTrack] = useState<AudioTrackState | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioError, setAudioError] = useState<string | null>(null);
  const [prophetStopSignal, setProphetStopSignal] = useState(0);
  const [hadithStopSignal, setHadithStopSignal] = useState(0);
  const [reciterStopSignal, setReciterStopSignal] = useState(0);
  const [adhanStopSignal, setAdhanStopSignal] = useState(0);
  const [esmaDuaStopSignal, setEsmaDuaStopSignal] = useState(0);

  const trackRef = useRef<AudioTrackState | null>(null);
  const settingsRef = useRef<ReaderSettings>(settings);
  trackRef.current = track;
  settingsRef.current = settings;

  // Boot Firebase connection check, Auth listener, public site settings & visit counter
  useEffect(() => {
    void testConnection();
    const unsub = onAuthStateChanged(auth, (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
    });
    void loadSiteSettings().then((loaded) => {
      setSiteSettings(loaded);
    });
    trackSiteVisitOnce();
    return unsub;
  }, []);

  // Keep HTML lang, dir (RTL for Arabic/Urdu), SEO document title, and shareable URL synced
  useEffect(() => {
    document.documentElement.lang = activeLanguage;
    document.documentElement.dir = langMeta.dir;

    if (route === 'reader') {
      const meta = getSurahMeta(selectedSurah);
      document.title = `${meta.nameTr} Suresi — ${siteSettings.siteName}`;
    } else if (route === 'prophets') {
      const prophet = selectedProphetSlug
        ? PROPHETS.find((p) => p.slug === selectedProphetSlug)
        : null;
      document.title = prophet
        ? `${prophet.nameTr} (${prophet.honorific}) — ${siteSettings.siteName}`
        : `${activeLanguage === 'tr' ? 'Peygamberler Hayatı' : 'Lives of the Prophets'} — ${siteSettings.siteName}`;
    } else if (route === 'hadiths') {
      const hadith = selectedHadithSlug
        ? HADITHS.find((h) => h.slug === selectedHadithSlug)
        : null;
      document.title = hadith
        ? `${hadith.titleTr} — ${siteSettings.siteName}`
        : `${activeLanguage === 'tr' ? 'Hadîs-i Şerîfler' : 'Selected Hadiths'} — ${siteSettings.siteName}`;
    } else if (route === 'reciters') {
      const reciter = selectedReciterSlug
        ? RECITER_PROFILES.find((r) => r.slug === selectedReciterSlug)
        : null;
      document.title = reciter
        ? `${reciter.nameTr} — ${siteSettings.siteName}`
        : `${activeLanguage === 'tr' ? 'En İyi Kur’an Okuyanlar' : 'Best Quran Reciters'} — ${siteSettings.siteName}`;
    } else if (route === 'adhan') {
      const adhan = selectedAdhanSlug
        ? ADHANS.find((a) => a.slug === selectedAdhanSlug)
        : null;
      document.title = adhan
        ? `${activeLanguage === 'tr' ? adhan.titleTr : adhan.titleEn} — ${siteSettings.siteName}`
        : `${activeLanguage === 'tr' ? 'En Güzel Ezan Sesleri · Namaza Çağrı' : 'Most Beautiful Adhan Recordings'} — ${siteSettings.siteName}`;
    } else if (route === 'esmadua') {
      const dua = selectedDuaSlug
        ? DUAS.find((d) => d.slug === selectedDuaSlug)
        : null;
      document.title = dua
        ? `${activeLanguage === 'tr' ? dua.titleTr : dua.titleEn} — ${siteSettings.siteName}`
        : `${activeLanguage === 'tr' ? 'Esmaü’l-Hüsna ve Sesli Dualar' : '99 Names & Audio Duas'} — ${siteSettings.siteName}`;
    } else if (route === 'calendar') {
      document.title = `${activeLanguage === 'tr' ? 'Dini Günler ve Geceler Takvimi' : 'Religious Days Calendar'} — ${siteSettings.siteName}`;
    } else if (route === 'search') {
      document.title = `${activeLanguage === 'tr' ? 'Kur’an’da Kelime ve Konu Arama' : 'Search the Quran'} — ${siteSettings.siteName}`;
    } else if (route === 'privacy') {
      document.title = `${legalLabels.privacy} — ${siteSettings.siteName}`;
    } else if (route === 'terms') {
      document.title = `${legalLabels.terms} — ${siteSettings.siteName}`;
    } else if (route === 'about') {
      document.title = `${legalLabels.about} — ${siteSettings.siteName}`;
    } else if (route === 'contact') {
      document.title = `${legalLabels.contact} — ${siteSettings.siteName}`;
    } else {
      document.title = `${siteSettings.siteName} — Kur’an-ı Kerim`;
    }

    try {
      const url = new URL(window.location.href);
      url.search = '';
      if (route === 'reader') {
        url.searchParams.set('sure', String(selectedSurah));
        if (targetAyah && targetAyah > 1) {
          url.searchParams.set('ayet', String(targetAyah));
        }
      } else if (route === 'surahs') {
        url.searchParams.set('sayfa', 'sureler');
      } else if (route === 'juz') {
        url.searchParams.set('sayfa', 'cuzler');
      } else if (route === 'prophets') {
        if (selectedProphetSlug) {
          url.searchParams.set('peygamber', selectedProphetSlug);
        } else {
          url.searchParams.set('sayfa', 'peygamberler');
        }
      } else if (route === 'hadiths') {
        if (selectedHadithSlug) {
          url.searchParams.set('hadis', selectedHadithSlug);
        } else {
          url.searchParams.set('sayfa', 'hadisler');
        }
      } else if (route === 'reciters') {
        if (selectedReciterSlug) {
          url.searchParams.set('kari', selectedReciterSlug);
        } else {
          url.searchParams.set('sayfa', 'kariler');
        }
      } else if (route === 'adhan') {
        if (selectedAdhanSlug) {
          url.searchParams.set('ezan', selectedAdhanSlug);
        } else {
          url.searchParams.set('sayfa', 'ezan');
        }
      } else if (route === 'esmadua') {
        if (selectedDuaSlug) {
          url.searchParams.set('dua', selectedDuaSlug);
        } else {
          url.searchParams.set('sayfa', 'esma-dua');
        }
      } else if (route === 'calendar') {
        url.searchParams.set('sayfa', 'dini-gunler');
      } else if (route === 'search') {
        url.searchParams.set('sayfa', 'arama');
      } else if (route === 'privacy') {
        url.searchParams.set('sayfa', 'gizlilik');
      } else if (route === 'terms') {
        url.searchParams.set('sayfa', 'kullanim-kosullari');
      } else if (route === 'about') {
        url.searchParams.set('sayfa', 'hakkimizda');
      } else if (route === 'contact') {
        url.searchParams.set('sayfa', 'iletisim');
      }
      window.history.replaceState({}, '', url.pathname + url.search);
    } catch {
      // Ignore history API errors in sandboxed iframes
    }
  }, [
    activeLanguage,
    langMeta.dir,
    legalLabels.about,
    legalLabels.contact,
    legalLabels.privacy,
    legalLabels.terms,
    route,
    selectedAdhanSlug,
    selectedDuaSlug,
    selectedHadithSlug,
    selectedProphetSlug,
    selectedReciterSlug,
    selectedSurah,
    siteSettings.siteName,
    targetAyah,
  ]);

  // Sync dark theme class on root <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.darkMode);
  }, [settings.darkMode]);

  // Sync playback rate
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = settings.playbackRate;
    }
  }, [settings.playbackRate]);

  // When user picks a language, also switch the Quran translation to match
  const handleSelectLanguage = useCallback(
    (code: LanguageCode) => {
      setSavedLanguage(code);
      const nextMeta = getLanguageMeta(code);
      setSettings((prev) => ({
        ...prev,
        translation: nextMeta.defaultTranslationEdition as TranslationEditionId,
      }));
    },
    [setSavedLanguage, setSettings]
  );

  // Load selected surah whenever surah/translation/reciter changes
  useEffect(() => {
    if (route !== 'reader') return;

    const controller = new AbortController();
    setIsLoadingSurah(true);
    setSurahError(null);

    fetchSurahContent(
      selectedSurah,
      settings.translation,
      settings.reciter,
      controller.signal
    )
      .then((data) => {
        setReaderContent(data);
        setIsLoadingSurah(false);
        trackSurahOpen(selectedSurah);

        const pending = pendingAutoPlayRef.current;
        if (pending && pending.surah === selectedSurah) {
          pendingAutoPlayRef.current = null;
          const ayahNum = Math.min(Math.max(1, pending.ayah), data.ayahCount);
          startPlayback(data, ayahNum, 'arabic');
        }
      })
      .catch((err: unknown) => {
        if (controller.signal.aborted) return;
        setIsLoadingSurah(false);
        setSurahError(
          err instanceof Error
            ? err.message
            : 'Sure yüklenirken bir hata oluştu.'
        );
      });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    route,
    selectedSurah,
    settings.translation,
    settings.reciter,
    reloadNonce,
  ]);

  // Seamlessly switch active audio track when reciter changes
  useEffect(() => {
    if (!track || track.content.reciterEdition === settings.reciter) return;
    let cancelled = false;
    fetchSurahContent(
      track.surahNumber,
      settings.translation,
      settings.reciter
    )
      .then((updated) => {
        if (cancelled) return;
        if (isPlaying) {
          startPlayback(updated, track.ayahNumber, 'arabic');
        } else {
          setTrack({
            surahNumber: updated.number,
            ayahNumber: track.ayahNumber,
            phase: 'arabic',
            content: updated,
          });
        }
      })
      .catch(() => {
        // Ignore background reciter switch errors
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [settings.reciter]);

  const startPlayback = useCallback(
    (content: SurahContent, ayahNumber: number, phase: AudioPhase) => {
      const audio = audioRef.current;
      if (!audio) return;

      const ayah = content.ayahs.find((a) => a.numberInSurah === ayahNumber);
      if (!ayah) return;

      // Ensure other audio streams stop when Quran recitation starts
      setProphetStopSignal((n) => n + 1);
      setHadithStopSignal((n) => n + 1);
      setReciterStopSignal((n) => n + 1);
      setAdhanStopSignal((n) => n + 1);
      setEsmaDuaStopSignal((n) => n + 1);

      const url =
        phase === 'translation' && ayah.audioTranslation
          ? ayah.audioTranslation
          : ayah.audioArabic;

      usedFallbackRef.current = false;
      setAudioError(null);
      setCurrentTime(0);
      setDuration(0);
      setTrack({
        surahNumber: content.number,
        ayahNumber: ayah.numberInSurah,
        phase,
        content,
      });

      setProgress({
        surahNumber: content.number,
        surahNameTr: content.nameTr,
        ayahNumber: ayah.numberInSurah,
        totalAyahs: content.ayahCount,
        updatedAt: Date.now(),
      });

      trackAudioPlay(content.number);

      audio.src = url;
      audio.playbackRate = settingsRef.current.playbackRate;
      setIsBuffering(true);
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError('Ses başlatılamadı. Oynat tuşuna dokunun.');
        });
    },
    [setProgress]
  );

  const handleAudioEnded = useCallback(() => {
    const current = trackRef.current;
    const prefs = settingsRef.current;
    if (!current) return;

    const ayahObj = current.content.ayahs.find(
      (a) => a.numberInSurah === current.ayahNumber
    );

    if (
      current.phase === 'arabic' &&
      prefs.playTranslationAfterArabic &&
      ayahObj?.audioTranslation
    ) {
      startPlayback(current.content, current.ayahNumber, 'translation');
      return;
    }

    if (prefs.repeatMode === 'ayah') {
      startPlayback(current.content, current.ayahNumber, 'arabic');
      return;
    }

    if (current.ayahNumber < current.content.ayahCount) {
      startPlayback(current.content, current.ayahNumber + 1, 'arabic');
      return;
    }

    if (prefs.repeatMode === 'surah') {
      startPlayback(current.content, 1, 'arabic');
      return;
    }

    setIsPlaying(false);
    setCurrentTime(0);
  }, [startPlayback]);

  const handleAudioError = useCallback(() => {
    const current = trackRef.current;
    const audio = audioRef.current;
    if (!current || !audio) return;

    const ayah = current.content.ayahs.find(
      (a) => a.numberInSurah === current.ayahNumber
    );

    if (
      current.phase === 'arabic' &&
      !usedFallbackRef.current &&
      ayah?.audioArabicFallback
    ) {
      usedFallbackRef.current = true;
      audio.src = ayah.audioArabicFallback;
      audio.playbackRate = settingsRef.current.playbackRate;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setIsBuffering(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setIsBuffering(false);
          setAudioError('Ses akışı yüklenemedi.');
        });
      return;
    }

    if (current.phase === 'translation') {
      handleAudioEnded();
      return;
    }

    setIsPlaying(false);
    setIsBuffering(false);
    setAudioError('Ses akışı yüklenemedi.');
  }, [handleAudioEnded]);

  const handleTogglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || !track) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      setAudioError(null);
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setAudioError('Oynatma başlatılamadı.'));
    }
  }, [isPlaying, track]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.code !== 'Space' || !track) return;
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      event.preventDefault();
      handleTogglePlay();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [track, handleTogglePlay]);

  const handleOpenSurah = useCallback(
    (surahNumber: number, ayahNumber = 1, autoPlay = false) => {
      if (autoPlay) {
        pendingAutoPlayRef.current = { surah: surahNumber, ayah: ayahNumber };
      } else {
        pendingAutoPlayRef.current = null;
      }
      setSelectedSurah(surahNumber);
      setTargetAyah(ayahNumber);
      setRoute('reader');
      if (ayahNumber === 1) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    []
  );

  const handlePlayAyahInReader = useCallback(
    (ayahNumber: number) => {
      if (!readerContent) return;
      if (
        track &&
        track.surahNumber === readerContent.number &&
        track.ayahNumber === ayahNumber
      ) {
        handleTogglePlay();
        return;
      }
      startPlayback(readerContent, ayahNumber, 'arabic');
    },
    [readerContent, track, handleTogglePlay, startPlayback]
  );

  const handlePlaySurahInReader = useCallback(() => {
    if (!readerContent) return;
    if (track && track.surahNumber === readerContent.number) {
      handleTogglePlay();
      return;
    }
    startPlayback(readerContent, 1, 'arabic');
  }, [readerContent, track, handleTogglePlay, startPlayback]);

  const handleToggleBookmark = useCallback(
    (ayah: CombinedAyah) => {
      const meta = getSurahMeta(selectedSurah);
      const id = `${selectedSurah}:${ayah.numberInSurah}`;
      setBookmarks((prev) => {
        const exists = prev.some((b) => b.id === id);
        if (exists) {
          return prev.filter((b) => b.id !== id);
        }
        return [
          ...prev,
          {
            id,
            surahNumber: selectedSurah,
            surahNameTr: meta.nameTr,
            ayahNumber: ayah.numberInSurah,
            arabicSnippet: ayah.arabic,
            translationSnippet: ayah.translation,
            createdAt: Date.now(),
          },
        ];
      });
    },
    [selectedSurah, setBookmarks]
  );

  const handleSetProgress = useCallback(
    (ayahNumber: number) => {
      const meta = getSurahMeta(selectedSurah);
      setProgress({
        surahNumber: meta.number,
        surahNameTr: meta.nameTr,
        ayahNumber,
        totalAyahs: meta.ayahCount,
        updatedAt: Date.now(),
      });
    },
    [selectedSurah, setProgress]
  );

  const handleUpdateSettings = useCallback(
    (patch: Partial<ReaderSettings>) => {
      setSettings((prev) => ({ ...prev, ...patch }));
    },
    [setSettings]
  );

  const handleCycleRepeat = useCallback(() => {
    setSettings((prev) => {
      const idx = REPEAT_ORDER.indexOf(prev.repeatMode);
      return {
        ...prev,
        repeatMode: REPEAT_ORDER[(idx + 1) % REPEAT_ORDER.length],
      };
    });
  }, [setSettings]);

  const handleCycleRate = useCallback(() => {
    setSettings((prev) => {
      const idx = PLAYBACK_RATES.indexOf(prev.playbackRate);
      return {
        ...prev,
        playbackRate: PLAYBACK_RATES[(idx + 1) % PLAYBACK_RATES.length],
      };
    });
  }, [setSettings]);

  const handleClosePlayer = useCallback(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = '';
    }
    setIsPlaying(false);
    setIsBuffering(false);
    setCurrentTime(0);
    setDuration(0);
    setAudioError(null);
    setTrack(null);
  }, []);

  const handleResumeReading = useCallback(() => {
    if (progress) {
      handleOpenSurah(progress.surahNumber, progress.ayahNumber, false);
    } else {
      handleOpenSurah(1, 1, false);
    }
  }, [progress, handleOpenSurah]);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--canvas)] text-[var(--ink)]">
      <audio
        ref={audioRef}
        preload="auto"
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration || 0)}
        onWaiting={() => setIsBuffering(true)}
        onPlaying={() => {
          setIsBuffering(false);
          setIsPlaying(true);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={handleAudioEnded}
        onError={handleAudioError}
      />

      <TopBar
        siteName={siteSettings.siteName}
        route={route}
        strings={strings}
        onNavigate={(next) => {
          setRoute(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onResumeReading={handleResumeReading}
        progress={progress}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomeView
            strings={strings}
            language={activeLanguage}
            siteSettings={siteSettings}
            progress={progress}
            selectedReciter={settings.reciter}
            onSelectReciter={(reciter) => handleUpdateSettings({ reciter })}
            onOpenSurah={handleOpenSurah}
            onBrowseSurahs={() => {
              setRoute('surahs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBrowseJuz={() => {
              setRoute('juz');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBrowseReciters={() => {
              setSelectedReciterSlug(null);
              setRoute('reciters');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateRoute={(next) => {
              if (next === 'esmadua') setSelectedDuaSlug(null);
              setRoute(next);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {(route === 'surahs' || route === 'juz') && (
          <SurahDirectory
            mode={route}
            strings={strings}
            translationEdition={settings.translation}
            onChangeMode={(m) => setRoute(m)}
            onOpenSurah={handleOpenSurah}
          />
        )}

        {route === 'bookmarks' && (
          <BookmarksView
            strings={strings}
            language={activeLanguage}
            bookmarks={bookmarks}
            progress={progress}
            onOpenSurah={handleOpenSurah}
            onRemoveBookmark={(id) =>
              setBookmarks((prev) => prev.filter((b) => b.id !== id))
            }
            onBrowseSurahs={() => {
              setRoute('surahs');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'reader' && (
          <ReaderView
            surahNumber={selectedSurah}
            content={readerContent}
            isLoading={isLoadingSurah}
            error={surahError}
            targetAyah={targetAyah}
            activeAudioSurah={track?.surahNumber ?? null}
            activeAudioAyah={track?.ayahNumber ?? null}
            isAudioPlaying={isPlaying}
            settings={settings}
            siteSettings={siteSettings}
            language={activeLanguage}
            strings={strings}
            bookmarks={bookmarks}
            progress={progress}
            onUpdateSettings={handleUpdateSettings}
            onBackToDirectory={() => setRoute('surahs')}
            onSelectSurah={(num, ayah = 1) => handleOpenSurah(num, ayah, false)}
            onPlayAyah={handlePlayAyahInReader}
            onPlaySurah={handlePlaySurahInReader}
            onToggleBookmark={handleToggleBookmark}
            onSetProgress={handleSetProgress}
            onRetry={() => setReloadNonce((n) => n + 1)}
          />
        )}

        {route === 'prophets' && (
          <ProphetsView
            selectedSlug={selectedProphetSlug}
            onSelectSlug={setSelectedProphetSlug}
            language={activeLanguage}
            onOpenSurah={(num, ayah = 1) => handleOpenSurah(num, ayah, false)}
            onBeforeNarrate={() => {
              handleClosePlayer();
              setHadithStopSignal((n) => n + 1);
              setReciterStopSignal((n) => n + 1);
              setAdhanStopSignal((n) => n + 1);
              setEsmaDuaStopSignal((n) => n + 1);
            }}
            externalStopSignal={prophetStopSignal}
          />
        )}

        {route === 'hadiths' && (
          <HadithsView
            siteName={siteSettings.siteName}
            selectedSlug={selectedHadithSlug}
            onSelectSlug={setSelectedHadithSlug}
            language={activeLanguage}
            onBeforeNarrate={() => {
              handleClosePlayer();
              setProphetStopSignal((n) => n + 1);
              setReciterStopSignal((n) => n + 1);
              setAdhanStopSignal((n) => n + 1);
              setEsmaDuaStopSignal((n) => n + 1);
            }}
            externalStopSignal={hadithStopSignal}
          />
        )}

        {route === 'reciters' && (
          <RecitersView
            selectedSlug={selectedReciterSlug}
            onSelectSlug={setSelectedReciterSlug}
            language={activeLanguage}
            selectedReciter={settings.reciter}
            onSelectReciter={(reciter) => handleUpdateSettings({ reciter })}
            onListenWithReciter={(reciter, surahNum) => {
              handleUpdateSettings({ reciter });
              handleOpenSurah(surahNum, 1, true);
            }}
            onBeforeSamplePlay={() => {
              handleClosePlayer();
              setProphetStopSignal((n) => n + 1);
              setHadithStopSignal((n) => n + 1);
              setAdhanStopSignal((n) => n + 1);
              setEsmaDuaStopSignal((n) => n + 1);
            }}
            externalStopSignal={reciterStopSignal}
          />
        )}

        {route === 'adhan' && (
          <AdhanView
            selectedSlug={selectedAdhanSlug}
            onSelectSlug={setSelectedAdhanSlug}
            language={activeLanguage}
            onBeforePlay={() => {
              handleClosePlayer();
              setProphetStopSignal((n) => n + 1);
              setHadithStopSignal((n) => n + 1);
              setReciterStopSignal((n) => n + 1);
              setEsmaDuaStopSignal((n) => n + 1);
            }}
            externalStopSignal={adhanStopSignal}
          />
        )}

        {route === 'esmadua' && (
          <EsmaDuaView
            siteName={siteSettings.siteName}
            language={activeLanguage}
            selectedDuaSlug={selectedDuaSlug}
            onSelectDuaSlug={setSelectedDuaSlug}
            onBeforeNarrate={() => {
              handleClosePlayer();
              setProphetStopSignal((n) => n + 1);
              setHadithStopSignal((n) => n + 1);
              setReciterStopSignal((n) => n + 1);
              setAdhanStopSignal((n) => n + 1);
            }}
            externalStopSignal={esmaDuaStopSignal}
          />
        )}

        {route === 'calendar' && (
          <ReligiousDaysView
            language={activeLanguage}
            onOpenSurah={(num, ayah = 1) => handleOpenSurah(num, ayah, false)}
            onOpenDua={(slug) => {
              setSelectedDuaSlug(slug);
              setRoute('esmadua');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'search' && (
          <QuranSearchView
            language={activeLanguage}
            translationEdition={settings.translation}
            onOpenSurah={handleOpenSurah}
          />
        )}

        {(route === 'privacy' ||
          route === 'terms' ||
          route === 'about' ||
          route === 'contact') && (
          <LegalPagesView
            page={route}
            siteName={siteSettings.siteName}
            language={activeLanguage}
            adsensePublisherId={siteSettings.adsensePublisherId}
            onBack={() => {
              setRoute('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateLegal={(nextPage) => {
              setRoute(nextPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route === 'admin' && (
          <AdminPanel
            user={user}
            authReady={authReady}
            siteSettings={siteSettings}
            onSettingsUpdated={(next) => setSiteSettings(next)}
            onExit={() => setRoute('home')}
          />
        )}
      </main>

      <footer
        className={`border-t border-[var(--border-hairline)] pt-8 ${
          track ? 'pb-28' : 'pb-8'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AdSenseSlot
            enabled={route !== 'admin' && siteSettings.adsenseEnabled}
            publisherId={siteSettings.adsensePublisherId}
            slotId={siteSettings.adsenseSlotFooter}
            label={strings.advertisementLabel}
            className="mt-0 mb-6"
          />
          <div className="flex flex-col items-center justify-between gap-4 text-xs text-[var(--ink-subtle)] sm:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-4">
              <span className="font-display text-base font-medium text-[var(--ink)]">
                {siteSettings.siteName}
              </span>
              <select
                aria-label="Language"
                value={activeLanguage}
                onChange={(e) =>
                  handleSelectLanguage(e.target.value as LanguageCode)
                }
                className="rounded-md border border-[var(--border-hairline)] bg-[var(--canvas)] px-2.5 py-1 text-xs text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code}>
                    {lang.nativeName}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setRoute('about');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {legalLabels.about}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoute('privacy');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {legalLabels.privacy}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoute('terms');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {legalLabels.terms}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRoute('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="hover:text-[var(--ink)] transition-colors cursor-pointer whitespace-nowrap"
              >
                {legalLabels.contact}
              </button>
              {siteSettings.youtubeUrl &&
                YOUTUBE_URL_REGEX.test(siteSettings.youtubeUrl) && (
                  <a
                    href={siteSettings.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-[var(--accent)] hover:underline whitespace-nowrap"
                  >
                    YouTube
                  </a>
                )}
            </div>
          </div>
          <p className="mt-4 text-center text-[11px] text-[var(--ink-subtle)]">
            {strings.footerSource}
          </p>
        </div>
      </footer>

      <CookieConsentBar
        offsetBottom={Boolean(track)}
        onOpenPrivacy={() => {
          setRoute('privacy');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {track && (
        <AudioPlayerBar
          surahNameTr={track.content.nameTr}
          surahNumber={track.surahNumber}
          ayahNumber={track.ayahNumber}
          totalAyahs={track.content.ayahCount}
          reciter={settings.reciter}
          phase={track.phase}
          isPlaying={isPlaying}
          isBuffering={isBuffering}
          currentTime={currentTime}
          duration={duration}
          repeatMode={settings.repeatMode}
          playbackRate={settings.playbackRate}
          errorMessage={audioError}
          onTogglePlay={handleTogglePlay}
          onPrev={() => {
            if (track.ayahNumber > 1) {
              startPlayback(track.content, track.ayahNumber - 1, 'arabic');
            }
          }}
          onNext={() => {
            if (track.ayahNumber < track.content.ayahCount) {
              startPlayback(track.content, track.ayahNumber + 1, 'arabic');
            }
          }}
          onSeek={(time) => {
            if (audioRef.current && Number.isFinite(time)) {
              audioRef.current.currentTime = time;
              setCurrentTime(time);
            }
          }}
          onCycleRepeat={handleCycleRepeat}
          onCycleRate={handleCycleRate}
          onOpenCurrentSurah={() =>
            handleOpenSurah(track.surahNumber, track.ayahNumber, false)
          }
          onClose={handleClosePlayer}
        />
      )}
    </div>
  );
}
