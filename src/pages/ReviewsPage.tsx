import React, { useState } from 'react';
import { Star, ExternalLink, CheckCircle2, MessageSquare } from 'lucide-react';
import {
  HOSPITAL_INFO,
  REVIEW_PLATFORMS,
  REVIEW_HIGHLIGHTS,
  ReviewTopic,
} from '../data/hospitalData';

const TOPIC_FILTERS: ReviewTopic[] = [
  'All',
  'Hygiene',
  'Staff Care',
  'Surgical Recovery',
  'Wait Times',
];

const FEEDBACK_STORAGE_KEY = 'sri-sai-patient-feedback';

export function ReviewsPage() {
  const [topic, setTopic] = useState<ReviewTopic>('All');
  const [fbName, setFbName] = useState('');
  const [fbContact, setFbContact] = useState('');
  const [fbType, setFbType] = useState('Compliment / Appreciation');
  const [fbMessage, setFbMessage] = useState('');
  const [fbError, setFbError] = useState<string | null>(null);
  const [fbSubmittedRef, setFbSubmittedRef] = useState<string | null>(null);

  const visibleReviews =
    topic === 'All'
      ? REVIEW_HIGHLIGHTS
      : REVIEW_HIGHLIGHTS.filter((r) => r.topic === topic);

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (fbMessage.trim().length < 10) {
      setFbError('Please share at least a brief sentence so our desk can respond properly.');
      return;
    }

    const ref = `FDB-${String(Date.now()).slice(-5)}`;
    try {
      const prevRaw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
      const prev = prevRaw ? JSON.parse(prevRaw) : [];
      localStorage.setItem(
        FEEDBACK_STORAGE_KEY,
        JSON.stringify([
          {
            ref,
            name: fbName.trim() || 'Anonymous family member',
            contact: fbContact.trim(),
            type: fbType,
            message: fbMessage.trim(),
            createdAt: new Date().toISOString(),
          },
          ...prev,
        ].slice(0, 10))
      );
    } catch {
      // Ignore local storage errors
    }

    setFbError(null);
    setFbSubmittedRef(ref);
    setFbName('');
    setFbContact('');
    setFbMessage('');
  };

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl pb-8 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
          Multi-Source Ratings & Reviews
        </p>
        <h1 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100">
          Public feedback across platforms, plus a direct resolution desk.
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
          Google Maps is our primary verified public rating source today. Additional
          third-party directory slots are prepared below without displaying unverified or
          placeholder star scores.
        </p>
      </header>

      {/* Primary Google Maps Highlight + Modular Platforms */}
      <section className="py-10 border-b border-slate-200 dark:border-slate-800">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Dominant Google Maps Card */}
          <div className="lg:col-span-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-7 flex flex-col justify-between theme-surface">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
                  Primary Verified Source
                </p>
                <span className="text-xs text-slate-500 dark:text-slate-400">Google Maps</span>
              </div>

              <div className="mt-5 flex items-baseline gap-3">
                <span className="font-serif text-5xl font-medium tabular-nums text-slate-900 dark:text-slate-100">
                  {HOSPITAL_INFO.googleRating}
                </span>
                <span className="text-sm text-slate-500 dark:text-slate-400">/ 5.0</span>
              </div>

              <div className="mt-2 flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="h-4 w-4 fill-amber-500 text-amber-500" />
                ))}
                <span className="ml-2 text-sm font-medium tabular-nums text-slate-700 dark:text-slate-200">
                  {HOSPITAL_INFO.googleReviewCount} Google reviews
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Public listing for {HOSPITAL_INFO.name} at G D, Bageria Road, Borough,
                Giridih. Open Google Maps to read every individual patient review.
              </p>
            </div>

            <a
              href={HOSPITAL_INFO.mapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F5C66] px-4 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap"
            >
              Read Reviews on Google Maps
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>

          {/* Modular Secondary Platforms */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {REVIEW_PLATFORMS.filter((p) => p.id !== 'google-maps').map((platform) => (
              <div
                key={platform.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1821] p-6 theme-surface"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-slate-900 dark:text-slate-100">
                      {platform.name}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      {platform.status}
                    </span>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {platform.description}
                  </p>
                </div>
                <p className="mt-5 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {platform.ctaLabel}
                </p>
              </div>
            ))}

            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 flex flex-col justify-between theme-surface">
              <div>
                <p className="text-xs font-semibold text-slate-900 dark:text-slate-100">
                  Rating Integrity Note
                </p>
                <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  We publish only verified public scores. When additional directories are
                  officially connected, their live counts will appear here automatically.
                </p>
              </div>
              <p className="mt-5 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
                Updated manually against public profile
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Topic-Filtered Review Highlights */}
      <section className="py-12 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
              Verified Review Highlights by Topic
            </h2>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Sample curated theme quotes representing common public feedback areas — sync
              with live Google API feed when ready.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter reviews by topic"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 p-1"
          >
            {TOPIC_FILTERS.map((item) => {
              const active = topic === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTopic(item)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#192734] dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {visibleReviews.map((rev) => (
            <blockquote
              key={rev.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 theme-surface"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span>{rev.topic}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rev.platform}</span>
                  <span aria-hidden="true">·</span>
                  <span>{rev.dateLabel}</span>
                </div>
                <p className="mt-4 font-serif text-[18px] leading-[1.55] text-slate-900 dark:text-slate-100">
                  {rev.quote}
                </p>
              </div>
              <footer className="mt-5 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <span>
                  {rev.authorLabel} · {rev.neighborhood}
                </span>
                <span className="tabular-nums font-medium text-slate-700 dark:text-slate-300">
                  {rev.rating}.0 / 5
                </span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* Accessible Patient Feedback & Resolution Channel */}
      <section className="pt-12" id="feedback-channel">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
              <MessageSquare className="h-3.5 w-3.5" />
              Patient Resolution Channel
            </div>
            <h2 className="mt-2 font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
              Share a concern, suggestion, or thank-you note
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              If something during your outpatient or inpatient visit could be improved,
              let our administration desk know directly so we can follow up respectfully.
            </p>
            <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Do not enter sensitive medical diagnoses or urgent complaints here. For
              immediate clinical assistance, speak with the 24-hour desk on{' '}
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="font-mono font-medium underline text-[#0F5C66] dark:text-[#4AB3BF]"
              >
                {HOSPITAL_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-7 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 sm:p-7 theme-surface">
            {fbSubmittedRef ? (
              <div className="space-y-4">
                <div className="flex items-center gap-2.5 text-[#0F5C66] dark:text-[#4AB3BF]">
                  <CheckCircle2 className="h-5 w-5" />
                  <span className="text-sm font-semibold">Feedback logged locally</span>
                </div>
                <p className="text-sm text-slate-700 dark:text-slate-200">
                  Reference ID:{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {fbSubmittedRef}
                  </span>
                </p>
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                  In this web preview, feedback is saved privately to your browser storage.
                  For direct desk follow-up, call {HOSPITAL_INFO.phoneDisplay} and mention
                  your note.
                </p>
                <button
                  type="button"
                  onClick={() => setFbSubmittedRef(null)}
                  className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Submit Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} className="space-y-4" noValidate>
                {fbError && (
                  <p
                    role="alert"
                    className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:text-red-200"
                  >
                    {fbError}
                  </p>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fb-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Your Name (Optional)
                    </label>
                    <input
                      id="fb-name"
                      type="text"
                      value={fbName}
                      onChange={(e) => setFbName(e.target.value)}
                      placeholder="Leave blank to stay anonymous"
                      className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1821] px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="fb-contact"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                    >
                      Callback Phone (Optional)
                    </label>
                    <input
                      id="fb-contact"
                      type="tel"
                      value={fbContact}
                      onChange={(e) => setFbContact(e.target.value)}
                      placeholder="10-digit number for response"
                      className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1821] px-3.5 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 placeholder:font-sans placeholder:text-slate-400 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="fb-type"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Topic Category
                  </label>
                  <select
                    id="fb-type"
                    value={fbType}
                    onChange={(e) => setFbType(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1821] px-3 text-sm text-slate-900 dark:text-slate-100 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                  >
                    <option>Compliment / Appreciation</option>
                    <option>Cleanliness & Hygiene</option>
                    <option>Wait Time or Scheduling</option>
                    <option>Billing or Communication Concern</option>
                    <option>General Suggestion</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="fb-message"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="fb-message"
                    rows={4}
                    required
                    value={fbMessage}
                    onChange={(e) => setFbMessage(e.target.value)}
                    placeholder="Share your experience or suggestion clearly..."
                    className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0F1821] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex h-11 items-center justify-center rounded-lg bg-[#0F5C66] px-5 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors cursor-pointer"
                >
                  Submit Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
