import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  Copy,
  EyeOff,
  LogOut,
  RefreshCw,
  Trash2,
} from 'lucide-react';
import { signInWithPopup, signOut, type User } from 'firebase/auth';
import { LANGUAGES } from '../data/i18n';
import { getSurahMeta } from '../data/surahs';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  auth,
  googleProvider,
} from '../services/firebase';
import {
  deleteCommentAdmin,
  fetchAllCommentsAdmin,
  fetchAnalyticsAdmin,
  saveSiteSettings,
  updateCommentStatus,
} from '../services/siteService';
import {
  ADSENSE_PUB_REGEX,
  ADSENSE_SLOT_REGEX,
  YOUTUBE_URL_REGEX,
  type CommentStatus,
  type DailyAnalytics,
  type LanguageCode,
  type SiteSettings,
  type SurahStat,
  type VisitorComment,
} from '../types/site';

interface AdminPanelProps {
  user: User | null;
  authReady: boolean;
  siteSettings: SiteSettings;
  onSettingsUpdated: (next: SiteSettings) => void;
  onExit: () => void;
}

type AdminTab = 'overview' | 'comments' | 'adsense' | 'settings';
type CommentFilter = 'all' | CommentStatus;

export function AdminPanel({
  user,
  authReady,
  siteSettings,
  onSettingsUpdated,
  onExit,
}: AdminPanelProps) {
  const [tab, setTab] = useState<AdminTab>('overview');
  const [authError, setAuthError] = useState<string | null>(null);
  const [signingIn, setSigningIn] = useState(false);

  const [daily, setDaily] = useState<DailyAnalytics[]>([]);
  const [topSurahs, setTopSurahs] = useState<SurahStat[]>([]);
  const [comments, setComments] = useState<VisitorComment[]>([]);
  const [commentFilter, setCommentFilter] = useState<CommentFilter>('pending');
  const [loadingData, setLoadingData] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  const [draft, setDraft] = useState<SiteSettings>(siteSettings);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [copiedAdsTxt, setCopiedAdsTxt] = useState(false);

  useEffect(() => {
    setDraft(siteSettings);
  }, [siteSettings]);

  const isAuthorized = Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()
  );

  const loadAdminData = async () => {
    setLoadingData(true);
    setDataError(null);
    try {
      const [analyticsRes, commentsRes] = await Promise.all([
        fetchAnalyticsAdmin(),
        fetchAllCommentsAdmin(),
      ]);
      setDaily(analyticsRes.daily);
      setTopSurahs(analyticsRes.topSurahs);
      setComments(commentsRes);
    } catch {
      setDataError(
        'Veriler yüklenirken bir sorun oluştu. Yenile düğmesine basıp tekrar deneyin.'
      );
    } finally {
      setLoadingData(false);
    }
  };

  useEffect(() => {
    if (!authReady || !isAuthorized) return;
    void loadAdminData();
  }, [authReady, isAuthorized]);

  const totals = useMemo(() => {
    return daily.reduce(
      (acc, d) => ({
        views: acc.views + d.views,
        surahOpens: acc.surahOpens + d.surahOpens,
        audioPlays: acc.audioPlays + d.audioPlays,
      }),
      { views: 0, surahOpens: 0, audioPlays: 0 }
    );
  }, [daily]);

  const pendingCount = useMemo(
    () => comments.filter((c) => c.status === 'pending').length,
    [comments]
  );

  const visibleComments = useMemo(() => {
    if (commentFilter === 'all') return comments;
    return comments.filter((c) => c.status === commentFilter);
  }, [comments, commentFilter]);

  const maxDailyViews = useMemo(
    () => Math.max(1, ...daily.slice(-14).map((d) => d.views)),
    [daily]
  );

  const handleSignIn = async () => {
    setAuthError(null);
    setSigningIn(true);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setAuthError('Giriş iptal edildi veya tamamlanamadı.');
    } finally {
      setSigningIn(false);
    }
  };

  const handleModerate = async (id: string, status: CommentStatus) => {
    try {
      await updateCommentStatus(id, status);
      setComments((prev) =>
        prev.map((c) => (c.id === id ? { ...c, status } : c))
      );
    } catch {
      setDataError('Yorum durumu güncellenemedi.');
    }
  };

  const handleDeleteComment = async (id: string) => {
    try {
      await deleteCommentAdmin(id);
      setComments((prev) => prev.filter((c) => c.id !== id));
    } catch {
      setDataError('Yorum silinemedi.');
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveMessage(null);
    setSaveError(null);

    if (!ADSENSE_PUB_REGEX.test(draft.adsensePublisherId.trim())) {
      setSaveError(
        'Yayıncı Kimliği boş olmalı veya "ca-pub-" ile başlayıp rakamlardan oluşmalıdır.'
      );
      return;
    }
    if (
      !ADSENSE_SLOT_REGEX.test(draft.adsenseSlotHome.trim()) ||
      !ADSENSE_SLOT_REGEX.test(draft.adsenseSlotReader.trim()) ||
      !ADSENSE_SLOT_REGEX.test(draft.adsenseSlotFooter.trim())
    ) {
      setSaveError('Reklam Slot ID alanları sadece rakam içermelidir.');
      return;
    }
    if (!YOUTUBE_URL_REGEX.test(draft.youtubeUrl.trim())) {
      setSaveError(
        'YouTube bağlantısı boş olmalı veya https://www.youtube.com/... ile başlamalıdır.'
      );
      return;
    }

    setSaving(true);
    try {
      const saved = await saveSiteSettings(draft);
      onSettingsUpdated(saved);
      setSaveMessage('Kaydedildi.');
      window.setTimeout(() => setSaveMessage(null), 2500);
    } catch (err) {
      setSaveError(
        err instanceof Error ? err.message : 'Ayarlar kaydedilemedi.'
      );
    } finally {
      setSaving(false);
    }
  };

  const generateAdsTxt = () => {
    const pub = draft.adsensePublisherId.trim();
    if (!pub.startsWith('ca-pub-')) {
      setSaveError('Önce geçerli bir ca-pub-... Yayıncı Kimliği girin.');
      return;
    }
    const pubNumber = pub.replace('ca-', '');
    setDraft((prev) => ({
      ...prev,
      adsTxt: `google.com, ${pubNumber}, DIRECT, f08c47fec0942fa0`,
    }));
    setSaveError(null);
  };

  const copyAdsTxt = async () => {
    if (!draft.adsTxt) return;
    try {
      await navigator.clipboard.writeText(draft.adsTxt);
      setCopiedAdsTxt(true);
      window.setTimeout(() => setCopiedAdsTxt(false), 1800);
    } catch {
      // Clipboard blocked
    }
  };

  // Sign-in gate
  if (!authReady) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center text-sm text-[var(--ink-subtle)]">
        Yükleniyor...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-display text-4xl font-medium text-[var(--ink)]">
          Yönetim Paneli
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          Analizleri görmek, yorumları yönetmek ve Google AdSense ayarlarını
          düzenlemek için site sahibi hesabınızla giriş yapın.
        </p>
        <button
          type="button"
          onClick={handleSignIn}
          disabled={signingIn}
          className="mt-7 w-full rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer disabled:opacity-60"
        >
          {signingIn ? 'Giriş yapılıyor...' : 'Google ile Yönetici Girişi'}
        </button>
        {authError && (
          <p className="mt-3 text-xs text-red-700 dark:text-red-400">
            {authError}
          </p>
        )}
        <button
          type="button"
          onClick={onExit}
          className="mt-5 text-xs text-[var(--ink-subtle)] hover:text-[var(--ink)] cursor-pointer"
        >
          Siteye Dön
        </button>
      </div>
    );
  }

  if (!isAuthorized) {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-medium text-[var(--ink)]">
          Yetkisiz Hesap
        </h1>
        <p className="mt-2 text-sm text-[var(--ink-muted)]">
          Bu yönetim paneline yalnızca yetkili site sahibi erişebilir.
        </p>
        <p className="mt-2 text-xs text-[var(--ink-subtle)]">{user.email}</p>
        <div className="mt-6 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="rounded-lg border border-[var(--border-hairline)] px-4 py-2 text-xs font-medium text-[var(--ink)] hover:bg-[var(--surface)] cursor-pointer"
          >
            Çıkış Yap
          </button>
          <button
            type="button"
            onClick={onExit}
            className="rounded-lg bg-[var(--accent)] px-4 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] cursor-pointer"
          >
            Siteye Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 pb-24 pt-10 sm:px-6 lg:px-8">
      {/* Simple Top Header */}
      <header className="flex flex-col gap-4 border-b border-[var(--border-hairline)] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-4xl font-medium tracking-tight text-[var(--ink)]">
            Yönetim Paneli
          </h1>
          <p className="mt-1 text-xs text-[var(--ink-subtle)]">
            {user.email} · Tüm değişiklikler canlı sitede hemen güncellenir.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => void loadAdminData()}
            disabled={loadingData}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Yenile</span>
          </button>
          <button
            type="button"
            onClick={() => void signOut(auth)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)] cursor-pointer whitespace-nowrap"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Çıkış</span>
          </button>
        </div>
      </header>

      {/* Only 4 Simple Tabs */}
      <nav
        aria-label="Yönetim sekmeleri"
        className="mt-6 flex items-center gap-1 overflow-x-auto rounded-lg bg-[var(--surface)] p-1 w-fit max-w-full"
      >
        {(
          [
            { id: 'overview', label: 'Özet' },
            {
              id: 'comments',
              label:
                pendingCount > 0 ? `Yorumlar (${pendingCount})` : 'Yorumlar',
            },
            { id: 'adsense', label: 'AdSense' },
            { id: 'settings', label: 'Site Ayarları' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              tab === item.id
                ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      {dataError && (
        <div className="mt-5 rounded-lg border border-red-300 bg-red-50/70 px-4 py-2.5 text-xs text-red-800 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          {dataError}
        </div>
      )}

      {/* TAB 1: ANALYTICS OVERVIEW */}
      {tab === 'overview' && (
        <div className="mt-8 space-y-10">
          <div className="grid grid-cols-2 gap-6 border-b border-[var(--border-hairline)] pb-8 sm:grid-cols-4">
            <div>
              <div className="font-display text-4xl font-medium tabular-nums text-[var(--ink)]">
                {totals.views}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-subtle)]">
                Ziyaret (Son 30 Gün)
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-medium tabular-nums text-[var(--ink)]">
                {totals.surahOpens}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-subtle)]">
                Sure Açılışı
              </div>
            </div>
            <div>
              <div className="font-display text-4xl font-medium tabular-nums text-[var(--ink)]">
                {totals.audioPlays}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-subtle)]">
                Sesli Dinleme
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setCommentFilter('pending');
                setTab('comments');
              }}
              className="text-left group cursor-pointer"
            >
              <div className="font-display text-4xl font-medium tabular-nums text-[var(--accent)]">
                {pendingCount}
              </div>
              <div className="mt-1 text-xs text-[var(--ink-subtle)] group-hover:text-[var(--ink)]">
                Bekleyen Yorum
              </div>
            </button>
          </div>

          {/* Last 14 Days Simple Bar Chart */}
          <section>
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              Günlük Ziyaretler
            </h2>
            {daily.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--ink-subtle)]">
                Henüz ziyaret kaydı oluşmadı. Ziyaretçiler siteyi açtıkça gerçek
                istatistikler burada görünecektir.
              </p>
            ) : (
              <div className="mt-5 flex h-44 items-end gap-2 border-b border-[var(--border-hairline)] pb-2">
                {daily.slice(-14).map((d) => {
                  const pct = Math.max(6, Math.round((d.views / maxDailyViews) * 100));
                  return (
                    <div
                      key={d.date}
                      className="flex flex-1 flex-col items-center justify-end gap-1.5 h-full"
                      title={`${d.date}: ${d.views} ziyaret, ${d.audioPlays} dinleme`}
                    >
                      <span className="text-[10px] tabular-nums text-[var(--ink-subtle)]">
                        {d.views}
                      </span>
                      <div
                        className="w-full max-w-[32px] rounded-t bg-[var(--accent)]/85 transition-opacity hover:opacity-100"
                        style={{ height: `${pct}%` }}
                      />
                      <span className="text-[10px] tabular-nums text-[var(--ink-subtle)]">
                        {d.date.slice(8)}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Most Opened Surahs */}
          <section>
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              En Çok Okunan Sureler
            </h2>
            {topSurahs.length === 0 ? (
              <p className="mt-3 text-sm text-[var(--ink-subtle)]">
                Henüz sure okuma verisi kaydedilmedi.
              </p>
            ) : (
              <div className="mt-4 divide-y divide-[var(--border-hairline)]">
                {topSurahs.slice(0, 8).map((item) => {
                  const meta = getSurahMeta(item.surahNumber);
                  return (
                    <div
                      key={item.surahNumber}
                      className="flex items-center justify-between py-3 text-sm"
                    >
                      <div className="flex items-baseline gap-2.5">
                        <span className="text-xs text-[var(--gold)] tabular-nums">
                          {String(meta.number).padStart(2, '0')}
                        </span>
                        <span className="font-medium text-[var(--ink)]">
                          {meta.nameTr}
                        </span>
                      </div>
                      <div className="text-xs text-[var(--ink-subtle)] tabular-nums">
                        {item.opens} okuma · {item.audioPlays} dinleme
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 2: COMMENTS MODERATION */}
      {tab === 'comments' && (
        <div className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              Ziyaretçi Yorumları
            </h2>
            <div className="inline-flex items-center gap-1 rounded-lg bg-[var(--surface)] p-1">
              {(
                [
                  { id: 'pending', label: 'Bekleyen' },
                  { id: 'approved', label: 'Onaylı' },
                  { id: 'hidden', label: 'Gizli' },
                  { id: 'all', label: 'Tümü' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setCommentFilter(f.id)}
                  className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    commentFilter === f.id
                      ? 'bg-[var(--canvas)] text-[var(--ink)] shadow-sm'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {visibleComments.length === 0 ? (
            <p className="py-12 text-center text-sm text-[var(--ink-subtle)]">
              Bu kategoride yorum bulunmuyor.
            </p>
          ) : (
            <div className="divide-y divide-[var(--border-hairline)]">
              {visibleComments.map((comment) => (
                <article key={comment.id} className="py-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--ink-subtle)]">
                        <span className="font-semibold text-[var(--ink)]">
                          {comment.authorName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>
                          {comment.surahNumber === 0
                            ? 'Genel'
                            : `${getSurahMeta(comment.surahNumber).nameTr} Suresi`}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{comment.language.toUpperCase()}</span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          {new Date(comment.createdAtMs).toLocaleDateString('tr-TR')}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            comment.status === 'approved'
                              ? 'text-[var(--accent)] font-medium'
                              : comment.status === 'pending'
                              ? 'text-[var(--gold)] font-medium'
                              : 'text-[var(--ink-subtle)]'
                          }
                        >
                          {comment.status === 'approved'
                            ? 'Yayında'
                            : comment.status === 'pending'
                            ? 'Onay bekliyor'
                            : 'Gizli'}
                        </span>
                      </div>
                      <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink-muted)]">
                        {comment.text}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {comment.status !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => void handleModerate(comment.id, 'approved')}
                          className="inline-flex items-center gap-1 rounded-md bg-[var(--accent)] px-2.5 py-1.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] cursor-pointer whitespace-nowrap"
                        >
                          <Check className="h-3.5 w-3.5" />
                          <span>Onayla</span>
                        </button>
                      )}
                      {comment.status !== 'hidden' && (
                        <button
                          type="button"
                          onClick={() => void handleModerate(comment.id, 'hidden')}
                          className="inline-flex items-center gap-1 rounded-md border border-[var(--border-hairline)] px-2.5 py-1.5 text-xs font-medium text-[var(--ink-muted)] hover:bg-[var(--surface)] cursor-pointer whitespace-nowrap"
                        >
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Gizle</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => void handleDeleteComment(comment.id)}
                        aria-label="Yorumu sil"
                        title="Sil"
                        className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-hairline)] text-[var(--ink-muted)] hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: GOOGLE ADSENSE */}
      {tab === 'adsense' && (
        <form onSubmit={handleSaveSettings} className="mt-8 max-w-2xl space-y-6">
          <div>
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              Google AdSense
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Kendi AdSense yayıncı kimliğinizi ve reklam birimi numaralarınızı
              ekleyin. Kapalıyken sitede hiç reklam görünmez.
            </p>
          </div>

          <label className="flex items-center gap-3 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)]/60 p-4 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={draft.adsenseEnabled}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  adsenseEnabled: e.target.checked,
                }))
              }
              className="h-4 w-4 accent-[var(--accent)]"
            />
            <div>
              <div className="text-sm font-medium text-[var(--ink)]">
                Google AdSense reklamlarını etkinleştir
              </div>
              <div className="text-xs text-[var(--ink-subtle)]">
                Geçerli bir ca-pub kimliği girildiğinde otomatik olarak devreye
                girer.
              </div>
            </div>
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Yayıncı Kimliği (Publisher ID)
            </span>
            <input
              type="text"
              value={draft.adsensePublisherId}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  adsensePublisherId: e.target.value,
                }))
              }
              placeholder="ca-pub-1234567890123456"
              className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </label>

          <div className="grid gap-4 sm:grid-cols-3">
            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Ana Sayfa Slot ID
              </span>
              <input
                type="text"
                value={draft.adsenseSlotHome}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    adsenseSlotHome: e.target.value,
                  }))
                }
                placeholder="1234567890"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm tabular-nums text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Okuma Sayfası Slot ID
              </span>
              <input
                type="text"
                value={draft.adsenseSlotReader}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    adsenseSlotReader: e.target.value,
                  }))
                }
                placeholder="2345678901"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm tabular-nums text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>
            <label className="block">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                Alt Alan Slot ID
              </span>
              <input
                type="text"
                value={draft.adsenseSlotFooter}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    adsenseSlotFooter: e.target.value,
                  }))
                }
                placeholder="3456789012"
                className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm tabular-nums text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-[var(--ink-muted)]">
                ads.txt İçeriği (Alan adınızın kök dizini için)
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={generateAdsTxt}
                  className="text-xs font-medium text-[var(--accent)] hover:underline cursor-pointer"
                >
                  Otomatik Oluştur
                </button>
                <button
                  type="button"
                  onClick={() => void copyAdsTxt()}
                  className="inline-flex items-center gap-1 text-xs text-[var(--ink-muted)] hover:text-[var(--ink)] cursor-pointer"
                >
                  {copiedAdsTxt ? (
                    <Check className="h-3.5 w-3.5 text-[var(--accent)]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedAdsTxt ? 'Kopyalandı' : 'Kopyala'}</span>
                </button>
              </div>
            </div>
            <textarea
              value={draft.adsTxt}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, adsTxt: e.target.value }))
              }
              rows={2}
              maxLength={1000}
              placeholder="google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0"
              className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2 text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {saving ? 'Kaydediliyor...' : 'AdSense Ayarlarını Kaydet'}
            </button>
            {saveMessage && (
              <span className="text-xs font-medium text-[var(--accent)]">
                {saveMessage}
              </span>
            )}
            {saveError && (
              <span className="text-xs text-red-700 dark:text-red-400">
                {saveError}
              </span>
            )}
          </div>
        </form>
      )}

      {/* TAB 4: GENERAL SITE SETTINGS */}
      {tab === 'settings' && (
        <form onSubmit={handleSaveSettings} className="mt-8 max-w-xl space-y-5">
          <div>
            <h2 className="font-display text-2xl font-medium text-[var(--ink)]">
              Site Ayarları
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              Sitenizin adını, varsayılan dilini ve yorum ayarlarını buradan
              değiştirebilirsiniz.
            </p>
          </div>

          <label className="block">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Site Adı
            </span>
            <input
              type="text"
              value={draft.siteName}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, siteName: e.target.value }))
              }
              maxLength={60}
              required
              className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Kısa Alt Başlık (İsteğe Bağlı)
            </span>
            <input
              type="text"
              value={draft.siteTagline}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, siteTagline: e.target.value }))
              }
              maxLength={160}
              className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              YouTube Kanal Linki (İsteğe Bağlı)
            </span>
            <input
              type="url"
              value={draft.youtubeUrl}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, youtubeUrl: e.target.value }))
              }
              maxLength={180}
              placeholder="https://www.youtube.com/@kanaladi"
              className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
            />
          </label>

          <label className="block">
            <span className="text-xs font-medium text-[var(--ink-muted)]">
              Varsayılan Dil (Yeni Ziyaretçiler İçin)
            </span>
            <select
              value={draft.defaultLanguage}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  defaultLanguage: e.target.value as LanguageCode,
                }))
              }
              className="mt-1.5 w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.nativeName} ({lang.code.toUpperCase()})
                </option>
              ))}
            </select>
          </label>

          <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
            <input
              type="checkbox"
              checked={draft.commentsEnabled}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  commentsEnabled: e.target.checked,
                }))
              }
              className="h-4 w-4 accent-[var(--accent)]"
            />
            <span className="text-sm text-[var(--ink)]">
              Ziyaretçi yorumlarını açık tut
            </span>
          </label>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-[var(--accent)] px-5 py-2.5 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer"
            >
              {saving ? 'Kaydediliyor...' : 'Ayarları Kaydet'}
            </button>
            {saveMessage && (
              <span className="text-xs font-medium text-[var(--accent)]">
                {saveMessage}
              </span>
            )}
            {saveError && (
              <span className="text-xs text-red-700 dark:text-red-400">
                {saveError}
              </span>
            )}
          </div>
        </form>
      )}
    </div>
  );
}
