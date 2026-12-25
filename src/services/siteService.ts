import {
  Timestamp,
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ADSENSE_PUB_REGEX,
  ADSENSE_SLOT_REGEX,
  DEFAULT_SITE_SETTINGS,
  YOUTUBE_URL_REGEX,
  type CommentStatus,
  type DailyAnalytics,
  type LanguageCode,
  type SiteSettings,
  type SurahStat,
  type VisitorComment,
} from '../types/site';
import { OperationType, db, handleFirestoreError } from './firebase';

function getTodayKey(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function toMs(val: unknown): number {
  if (val instanceof Timestamp) return val.toMillis();
  return Date.now();
}

function mapComment(id: string, data: Record<string, unknown>): VisitorComment {
  return {
    id,
    authorName: String(data.authorName ?? ''),
    text: String(data.text ?? ''),
    surahNumber: Number(data.surahNumber ?? 0),
    language: (data.language as LanguageCode) ?? 'tr',
    status: (data.status as CommentStatus) ?? 'pending',
    createdAtMs: toMs(data.createdAt),
  };
}

export async function loadSiteSettings(): Promise<SiteSettings> {
  const path = 'settings/site';
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    const d = snap.data();
    return {
      siteName:
        typeof d.siteName === 'string' && d.siteName.trim()
          ? d.siteName
          : DEFAULT_SITE_SETTINGS.siteName,
      siteTagline: typeof d.siteTagline === 'string' ? d.siteTagline : '',
      defaultLanguage: (d.defaultLanguage as LanguageCode) ?? 'tr',
      commentsEnabled:
        typeof d.commentsEnabled === 'boolean' ? d.commentsEnabled : true,
      adsenseEnabled:
        typeof d.adsenseEnabled === 'boolean' ? d.adsenseEnabled : false,
      adsensePublisherId:
        typeof d.adsensePublisherId === 'string' &&
        ADSENSE_PUB_REGEX.test(d.adsensePublisherId)
          ? d.adsensePublisherId
          : '',
      adsenseSlotHome:
        typeof d.adsenseSlotHome === 'string' &&
        ADSENSE_SLOT_REGEX.test(d.adsenseSlotHome)
          ? d.adsenseSlotHome
          : '',
      adsenseSlotReader:
        typeof d.adsenseSlotReader === 'string' &&
        ADSENSE_SLOT_REGEX.test(d.adsenseSlotReader)
          ? d.adsenseSlotReader
          : '',
      adsenseSlotFooter:
        typeof d.adsenseSlotFooter === 'string' &&
        ADSENSE_SLOT_REGEX.test(d.adsenseSlotFooter)
          ? d.adsenseSlotFooter
          : '',
      adsTxt: typeof d.adsTxt === 'string' ? d.adsTxt : '',
      youtubeUrl:
        typeof d.youtubeUrl === 'string' &&
        YOUTUBE_URL_REGEX.test(d.youtubeUrl)
          ? d.youtubeUrl
          : '',
    };
  } catch (error) {
    console.warn('Could not load site settings, using defaults:', error);
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function saveSiteSettings(
  next: SiteSettings
): Promise<SiteSettings> {
  const path = 'settings/site';
  const sanitized: SiteSettings = {
    siteName: next.siteName.trim().slice(0, 60) || 'Tilavet',
    siteTagline: next.siteTagline.trim().slice(0, 160),
    defaultLanguage: next.defaultLanguage,
    commentsEnabled: Boolean(next.commentsEnabled),
    adsenseEnabled: Boolean(next.adsenseEnabled),
    adsensePublisherId: next.adsensePublisherId.trim(),
    adsenseSlotHome: next.adsenseSlotHome.trim(),
    adsenseSlotReader: next.adsenseSlotReader.trim(),
    adsenseSlotFooter: next.adsenseSlotFooter.trim(),
    adsTxt: next.adsTxt.trim().slice(0, 1000),
    youtubeUrl: next.youtubeUrl.trim(),
  };

  if (!ADSENSE_PUB_REGEX.test(sanitized.adsensePublisherId)) {
    throw new Error(
      'Geçersiz AdSense Yayıncı Kimliği. Örnek: ca-pub-1234567890123456'
    );
  }
  if (
    !ADSENSE_SLOT_REGEX.test(sanitized.adsenseSlotHome) ||
    !ADSENSE_SLOT_REGEX.test(sanitized.adsenseSlotReader) ||
    !ADSENSE_SLOT_REGEX.test(sanitized.adsenseSlotFooter)
  ) {
    throw new Error('Reklam birimi kimliği (Slot ID) sadece rakamlardan oluşmalıdır.');
  }
  if (!YOUTUBE_URL_REGEX.test(sanitized.youtubeUrl)) {
    throw new Error(
      'Geçersiz YouTube bağlantısı. Örnek: https://www.youtube.com/@kanaladi'
    );
  }

  try {
    await setDoc(doc(db, 'settings', 'site'), {
      ...sanitized,
      updatedAt: serverTimestamp(),
    });
    return sanitized;
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Public comments (only approved)
export async function fetchApprovedComments(
  surahNumber?: number
): Promise<VisitorComment[]> {
  const path = 'comments';
  try {
    const q =
      typeof surahNumber === 'number'
        ? query(
            collection(db, path),
            where('status', '==', 'approved'),
            where('surahNumber', '==', surahNumber),
            orderBy('createdAt', 'desc'),
            limit(30)
          )
        : query(
            collection(db, path),
            where('status', '==', 'approved'),
            orderBy('createdAt', 'desc'),
            limit(30)
          );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapComment(d.id, d.data()));
  } catch (error) {
    // Fallback query without composite index requirement if index isn't built yet
    try {
      const qFallback = query(
        collection(db, path),
        where('status', '==', 'approved'),
        limit(50)
      );
      const snap = await getDocs(qFallback);
      const items = snap.docs
        .map((d) => mapComment(d.id, d.data()))
        .filter((item) =>
          typeof surahNumber === 'number'
            ? item.surahNumber === surahNumber
            : true
        )
        .sort((a, b) => b.createdAtMs - a.createdAtMs);
      return items.slice(0, 30);
    } catch (innerError) {
      handleFirestoreError(innerError, OperationType.LIST, path);
    }
  }
}

// Visitor submits a new comment (always pending until admin reviews)
export async function submitVisitorComment(payload: {
  authorName: string;
  text: string;
  surahNumber: number;
  language: LanguageCode;
}): Promise<void> {
  const authorName = payload.authorName.trim().slice(0, 60);
  const text = payload.text.trim().slice(0, 800);
  const surahNumber = Math.min(114, Math.max(0, Math.round(payload.surahNumber)));

  if (authorName.length < 2) {
    throw new Error('İsim en az 2 karakter olmalıdır.');
  }
  if (text.length < 5) {
    throw new Error('Yorum en az 5 karakter olmalıdır.');
  }

  const path = 'comments';
  try {
    await addDoc(collection(db, path), {
      authorName,
      text,
      surahNumber,
      language: payload.language,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Admin-only comment moderation
export async function fetchAllCommentsAdmin(): Promise<VisitorComment[]> {
  const path = 'comments';
  try {
    const q = query(
      collection(db, path),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => mapComment(d.id, d.data()));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateCommentStatus(
  id: string,
  status: CommentStatus
): Promise<void> {
  const path = `comments/${id}`;
  try {
    await updateDoc(doc(db, 'comments', id), {
      status,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteCommentAdmin(id: string): Promise<void> {
  const path = `comments/${id}`;
  try {
    await deleteDoc(doc(db, 'comments', id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Session-throttled anonymous analytics writers
async function bumpDailyField(
  field: 'views' | 'audioPlays' | 'surahOpens'
): Promise<void> {
  const dayId = getTodayKey();
  const ref = doc(db, 'analytics', dayId);
  try {
    await updateDoc(ref, {
      [field]: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch {
    try {
      await setDoc(ref, {
        date: dayId,
        views: field === 'views' ? 1 : 0,
        audioPlays: field === 'audioPlays' ? 1 : 0,
        surahOpens: field === 'surahOpens' ? 1 : 0,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Analytics must never interrupt Quran reading/playback
    }
  }
}

async function bumpSurahField(
  surahNumber: number,
  field: 'opens' | 'audioPlays'
): Promise<void> {
  if (surahNumber < 1 || surahNumber > 114) return;
  const surahId = String(surahNumber);
  const ref = doc(db, 'surahStats', surahId);
  try {
    await updateDoc(ref, {
      [field]: increment(1),
      updatedAt: serverTimestamp(),
    });
  } catch {
    try {
      await setDoc(ref, {
        surahNumber,
        opens: field === 'opens' ? 1 : 0,
        audioPlays: field === 'audioPlays' ? 1 : 0,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Ignore silently to keep reading resilient
    }
  }
}

export function trackSiteVisitOnce(): void {
  const key = `tilavet_visit_${getTodayKey()}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // Continue gracefully
  }
  void bumpDailyField('views');
}

export function trackSurahOpen(surahNumber: number): void {
  const key = `tilavet_open_${getTodayKey()}_${surahNumber}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // Continue gracefully
  }
  void bumpDailyField('surahOpens');
  void bumpSurahField(surahNumber, 'opens');
}

export function trackAudioPlay(surahNumber: number): void {
  const key = `tilavet_play_${getTodayKey()}_${surahNumber}`;
  try {
    if (sessionStorage.getItem(key)) return;
    sessionStorage.setItem(key, '1');
  } catch {
    // Continue gracefully
  }
  void bumpDailyField('audioPlays');
  void bumpSurahField(surahNumber, 'audioPlays');
}

// Admin-only analytics readers
export async function fetchAnalyticsAdmin(): Promise<{
  daily: DailyAnalytics[];
  topSurahs: SurahStat[];
}> {
  const dailyPath = 'analytics';
  const surahPath = 'surahStats';
  try {
    const [dailySnap, surahSnap] = await Promise.all([
      getDocs(
        query(collection(db, dailyPath), orderBy('date', 'desc'), limit(30))
      ),
      getDocs(
        query(collection(db, surahPath), orderBy('opens', 'desc'), limit(10))
      ),
    ]);

    const daily: DailyAnalytics[] = dailySnap.docs
      .map((d) => {
        const data = d.data();
        return {
          date: String(data.date ?? d.id),
          views: Number(data.views ?? 0),
          audioPlays: Number(data.audioPlays ?? 0),
          surahOpens: Number(data.surahOpens ?? 0),
        };
      })
      .sort((a, b) => a.date.localeCompare(b.date));

    const topSurahs: SurahStat[] = surahSnap.docs.map((d) => {
      const data = d.data();
      return {
        surahNumber: Number(data.surahNumber ?? d.id),
        opens: Number(data.opens ?? 0),
        audioPlays: Number(data.audioPlays ?? 0),
      };
    });

    return { daily, topSurahs };
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, dailyPath);
  }
}
