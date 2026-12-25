import { useEffect, useState } from 'react';
import { getSurahMeta } from '../data/surahs';
import type { UiStrings } from '../data/i18n';
import {
  fetchApprovedComments,
  submitVisitorComment,
} from '../services/siteService';
import type { LanguageCode, VisitorComment } from '../types/site';

interface CommentsSectionProps {
  surahNumber: number; // 0 = general site comment
  language: LanguageCode;
  strings: UiStrings;
  enabled: boolean;
}

export function CommentsSection({
  surahNumber,
  language,
  strings,
  enabled,
}: CommentsSectionProps) {
  const [comments, setComments] = useState<VisitorComment[]>([]);
  const [loading, setLoading] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [text, setText] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!enabled) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    fetchApprovedComments(surahNumber)
      .then((items) => {
        if (!cancelled) {
          setComments(items);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [surahNumber, enabled]);

  if (!enabled) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setSubmitting(true);
    try {
      await submitVisitorComment({
        authorName,
        text,
        surahNumber,
        language,
      });
      setAuthorName('');
      setText('');
      setNotice(strings.commentSentNotice);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Yorum gönderilemedi.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mt-14 border-t border-[var(--border-hairline)] pt-10">
      <div className="max-w-2xl">
        <h2 className="font-display text-3xl font-medium text-[var(--ink)]">
          {strings.commentsTitle}
        </h2>
        <p className="mt-1 text-sm text-[var(--ink-muted)]">
          {strings.commentsSubtitle}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 space-y-3">
          <input
            type="text"
            value={authorName}
            onChange={(e) => setAuthorName(e.target.value)}
            placeholder={strings.commentNamePlaceholder}
            maxLength={60}
            required
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none sm:max-w-xs"
          />
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={strings.commentTextPlaceholder}
            rows={3}
            maxLength={800}
            required
            className="w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none resize-y"
          />
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-[var(--accent)] px-5 py-2 text-xs font-medium text-[#fbf9f5] dark:text-[#111412] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
            >
              {submitting ? '...' : strings.commentSubmit}
            </button>
            {notice && (
              <span className="text-xs text-[var(--accent)]">{notice}</span>
            )}
            {error && (
              <span className="text-xs text-red-700 dark:text-red-400">
                {error}
              </span>
            )}
          </div>
        </form>

        <div className="mt-8 divide-y divide-[var(--border-hairline)]">
          {loading ? (
            <div className="py-6 text-xs text-[var(--ink-subtle)]">...</div>
          ) : comments.length === 0 ? (
            <p className="py-6 text-sm text-[var(--ink-subtle)]">
              {strings.noCommentsYet}
            </p>
          ) : (
            comments.map((item) => (
              <article key={item.id} className="py-5">
                <div className="flex items-center gap-2 text-xs text-[var(--ink-subtle)]">
                  <span className="font-medium text-[var(--ink)]">
                    {item.authorName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {item.surahNumber === 0
                      ? strings.siteWideLabel
                      : getSurahMeta(item.surahNumber).nameTr}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">
                    {new Date(item.createdAtMs).toLocaleDateString()}
                  </span>
                </div>
                <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.text}
                </p>
              </article>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
