import { ArrowRight, Phone, Star, ExternalLink, MapPin } from 'lucide-react';
import {
  HOSPITAL_INFO,
  GENERATED_MEDIA,
  REAL_MEDIA,
  DEPARTMENTS,
  OUTCOME_METRICS,
  REVIEW_HIGHLIGHTS,
  PageRoute,
} from '../data/hospitalData';
import { MediaSlot } from '../components/MediaSlot';
import { HospitalMap } from '../components/HospitalMap';

interface HomePageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
  quotaExceeded: boolean;
  apiKeyPresent: boolean;
}

export function HomePage({
  onNavigate,
  onOpenBooking,
  quotaExceeded,
  apiKeyPresent,
}: HomePageProps) {
  const featuredDepts = DEPARTMENTS.slice(0, 6);
  const compactOutcomes = OUTCOME_METRICS.filter((m) =>
    ['google-score', 'google-count', 'short-stay', 'followup-contact'].includes(m.id)
  );

  return (
    <div>
      {/* Hero Section */}
      <section className="mx-auto max-w-[1200px] px-4 pt-10 pb-12 sm:px-6 lg:px-8 lg:pt-14 lg:pb-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
              G D, Bageria Road, Giridih · Open 24 Hours
            </p>
            <h1 className="mt-3 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-medium leading-[1.08] tracking-tight text-slate-900 dark:text-slate-100">
              Calm, attentive hospital care for Giridih families.
            </h1>
            <p className="mt-5 max-w-md text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
              Sri Sai Hospital combines 24-hour emergency readiness with planned
              laparoscopic surgery, proctology, internal medicine, pediatrics, and
              cardiology consultations under one roof on Bageria Road.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onOpenBooking()}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#0F5C66] px-5 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Book Visit
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-4 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0"
              >
                <Phone className="h-4 w-4 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <span className="font-mono tabular-nums">{HOSPITAL_INFO.phoneDisplay}</span>
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              For urgent medical emergencies, visit our ground-floor casualty desk
              directly — no online appointment needed.
            </p>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <MediaSlot
              src={GENERATED_MEDIA.heroExterior.src}
              alt={GENERATED_MEDIA.heroExterior.alt}
              slotId={GENERATED_MEDIA.heroExterior.slotId}
              slotLabel={GENERATED_MEDIA.heroExterior.slotLabel}
              aspectClass="aspect-[16/9]"
              priority
            />
          </div>
        </div>

        {/* Full-width Headline Trust Bar */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-200 dark:divide-slate-800 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4 theme-surface">
          <div className="p-5 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" />
              <span>Verified Google Rating</span>
            </div>
            <p className="mt-2 font-serif text-3xl font-medium tabular-nums text-slate-900 dark:text-slate-100">
              {HOSPITAL_INFO.googleRating}
              <span className="ml-1 font-sans text-sm font-normal text-slate-500 dark:text-slate-400">
                / 5
              </span>
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 tabular-nums">
              Based on {HOSPITAL_INFO.googleReviewCount} public Google reviews
            </p>
          </div>

          <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800 sm:border-t-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">Hospital Hours</p>
            <p className="mt-2 font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
              Open 24 Hours
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Casualty, reception & inpatient nursing
            </p>
          </div>

          <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800 lg:border-t-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">24/7 Desk Line</p>
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="mt-2 block font-mono text-2xl font-medium tabular-nums text-[#0F5C66] dark:text-[#4AB3BF] hover:underline"
            >
              {HOSPITAL_INFO.phoneDisplay}
            </a>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              OPD scheduling & directions help
            </p>
          </div>

          <div className="p-5 sm:p-6 border-t border-slate-200 dark:border-slate-800 lg:border-t-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">Location</p>
            <p className="mt-2 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
              G D, Bageria Road, Borough
            </p>
            <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
              Giridih, Jharkhand 815316
            </p>
          </div>
        </div>
      </section>

      {/* Real Hospital & Community Photos */}
      <section className="mx-auto max-w-[1200px] px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between pb-6 border-b border-slate-200 dark:border-slate-800">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
              Real Moments · Giridih
            </p>
            <h2 className="mt-1.5 font-serif text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100">
              Inside our diagnostics desk & community outreach
            </h2>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Verified hospital and local Giridih camp photography
          </p>
        </div>

        {/* Row 1: Wide Blood Donation Camp photo + editorial story */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <MediaSlot
              src={REAL_MEDIA.bloodDonationCamp.src}
              alt={REAL_MEDIA.bloodDonationCamp.alt}
              slotId={REAL_MEDIA.bloodDonationCamp.slotId}
              slotLabel={REAL_MEDIA.bloodDonationCamp.slotLabel}
              aspectClass="aspect-[16/9]"
              objectPositionClass={REAL_MEDIA.bloodDonationCamp.objectPositionClass}
              priority
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Community Health · November 2025
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
              {REAL_MEDIA.bloodDonationCamp.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {REAL_MEDIA.bloodDonationCamp.caption}
            </p>
            <button
              type="button"
              onClick={() => onNavigate('outcomes')}
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C66] dark:text-[#4AB3BF] hover:underline cursor-pointer"
            >
              View care standards & outreach
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Row 2: Height-matched Lab Sample Desk + Microscopy photos */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <MediaSlot
              src={REAL_MEDIA.sampleCollectionDesk.src}
              alt={REAL_MEDIA.sampleCollectionDesk.alt}
              slotId={REAL_MEDIA.sampleCollectionDesk.slotId}
              slotLabel={REAL_MEDIA.sampleCollectionDesk.slotLabel}
              aspectClass="aspect-[4/3]"
              objectPositionClass={REAL_MEDIA.sampleCollectionDesk.objectPositionClass}
            />
            <p className="mt-2.5 text-sm font-medium text-slate-900 dark:text-slate-100">
              {REAL_MEDIA.sampleCollectionDesk.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {REAL_MEDIA.sampleCollectionDesk.caption}
            </p>
          </div>
          <div className="md:col-span-5">
            <MediaSlot
              src={REAL_MEDIA.microscopyLab.src}
              alt={REAL_MEDIA.microscopyLab.alt}
              slotId={REAL_MEDIA.microscopyLab.slotId}
              slotLabel={REAL_MEDIA.microscopyLab.slotLabel}
              aspectClass="aspect-square"
              objectPositionClass={REAL_MEDIA.microscopyLab.objectPositionClass}
            />
            <p className="mt-2.5 text-sm font-medium text-slate-900 dark:text-slate-100">
              {REAL_MEDIA.microscopyLab.title}
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {REAL_MEDIA.microscopyLab.caption}
            </p>
          </div>
        </div>
      </section>

      {/* Scannable Specialties */}
      <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0F1821] theme-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
                Clinical Departments
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100">
                Coordinated surgical and everyday medical care
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C66] dark:text-[#4AB3BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              View all 7 departments
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredDepts.map((dept) => (
              <div
                key={dept.id}
                className="flex h-full flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#121C26] p-6 theme-surface"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span className="font-mono tabular-nums">{dept.code}</span>
                    <span aria-hidden="true">·</span>
                    <span>{dept.category}</span>
                  </div>
                  <h3 className="mt-3 font-serif text-xl font-medium text-slate-900 dark:text-slate-100">
                    {dept.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {dept.shortSummary}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                  <button
                    type="button"
                    onClick={() => onNavigate('services')}
                    className="text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 transition-colors cursor-pointer"
                  >
                    What to expect
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenBooking({ departmentId: dept.id })}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F5C66] dark:text-[#4AB3BF] hover:underline cursor-pointer whitespace-nowrap"
                  >
                    Book consult
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compact Outcomes Strip */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
              Transparency & Care Standards
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100">
              Separating verified public ratings from operational targets
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('outcomes')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C66] dark:text-[#4AB3BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
          >
            Explore Care Outcomes
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {compactOutcomes.map((metric) => (
            <div
              key={metric.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-5 theme-surface flex flex-col justify-between"
            >
              <div>
                <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                  {metric.sourceType === 'verified_public'
                    ? 'Verified Public Listing'
                    : 'Hospital-Supplied Target'}
                </p>
                <p className="mt-3 font-serif text-3xl font-medium tabular-nums text-slate-900 dark:text-slate-100">
                  {metric.value}
                  {metric.unit && (
                    <span className="ml-1.5 font-sans text-xs font-normal text-slate-500 dark:text-slate-400">
                      {metric.unit}
                    </span>
                  )}
                </p>
                <p className="mt-1.5 text-sm font-semibold text-slate-800 dark:text-slate-200">
                  {metric.label}
                </p>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {metric.context}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Patient Review Themes */}
      <section className="border-t border-slate-200/80 dark:border-slate-800/80 bg-white dark:bg-[#0F1821] theme-surface">
        <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
                Multi-Source Trust Hub
              </p>
              <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100">
                What patients appreciate most during visits
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reviews')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0F5C66] dark:text-[#4AB3BF] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
            >
              Read reviews & share feedback
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {REVIEW_HIGHLIGHTS.slice(0, 2).map((review) => (
              <blockquote
                key={review.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-[#F8FAFC] dark:bg-[#121C26] p-6 sm:p-7 theme-surface"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                    <span>{review.topic}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.platform}</span>
                    <span aria-hidden="true">·</span>
                    <span>{review.neighborhood}</span>
                  </div>
                  <p className="mt-4 font-serif text-[19px] leading-[1.5] text-slate-900 dark:text-slate-100">
                    {review.quote}
                  </p>
                </div>
                <footer className="mt-6 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span>{review.authorLabel}</span>
                  <span className="tabular-nums font-medium text-slate-700 dark:text-slate-300">
                    {review.rating}.0 / 5
                  </span>
                </footer>
              </blockquote>
            ))}
          </div>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            Note: The 4.9 / 5 rating and 551 review count are verified public Google Maps figures.
            Representative theme quotes above are placeholders ready to sync with live individual reviews.
          </p>
        </div>
      </section>

      {/* Satellite Map Preview */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
              Visit Us in Giridih
            </p>
            <h2 className="mt-2 font-serif text-3xl font-medium tracking-tight text-slate-900 dark:text-slate-100">
              Direct access off Bageria Road
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Located in Borough, Giridih with clear road approaches from across the
              district and a covered ground-floor portico for elderly patients,
              families, and casualty arrivals.
            </p>

            <div className="mt-6 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <span>{HOSPITAL_INFO.address}</span>
              </div>
              <p className="pl-6 font-mono text-xs tabular-nums text-slate-500 dark:text-slate-400">
                {HOSPITAL_INFO.coordinates.lat}, {HOSPITAL_INFO.coordinates.lng}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('location')}
                className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0F5C66] px-5 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap cursor-pointer"
              >
                Full Map & Directions
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={HOSPITAL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                Open Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <HospitalMap
              heightClass="h-[360px]"
              initialZoom={14}
              showLayerControls={false}
              quotaExceeded={quotaExceeded}
              apiKeyPresent={apiKeyPresent}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
