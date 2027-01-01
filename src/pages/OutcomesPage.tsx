import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  OUTCOME_METRICS,
  CARE_TIMELINE,
  OUTREACH_INITIATIVES,
  GENERATED_MEDIA,
  REAL_MEDIA,
  PageRoute,
} from '../data/hospitalData';
import { MediaSlot } from '../components/MediaSlot';

interface OutcomesPageProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
}

const RECOVERY_BENCHMARKS = [
  {
    label: 'Written Discharge & Medication Checklist',
    percent: 100,
    caption: 'Target workflow on every inpatient surgical discharge',
  },
  {
    label: 'Pre-List OT Autoclave Verification Log',
    percent: 100,
    caption: 'Target compliance log before scheduled procedures',
  },
  {
    label: 'Minimally Invasive First Assessment',
    percent: 85,
    caption: 'Illustrative share of eligible routine cases evaluated for laparoscopy',
  },
  {
    label: 'Planned 7-Day Follow-Up Guidance',
    percent: 96,
    caption: 'Illustrative target for scheduled wound/recovery reviews',
  },
];

export function OutcomesPage({ onNavigate, onOpenBooking }: OutcomesPageProps) {
  const verifiedMetrics = OUTCOME_METRICS.filter((m) => m.sourceType === 'verified_public');
  const operationalMetrics = OUTCOME_METRICS.filter(
    (m) => m.sourceType === 'hospital_supplied'
  );

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Header */}
      <header className="max-w-3xl pb-10 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
          Positive Impact & Care Outcomes
        </p>
        <h1 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100">
          Measured surgical recovery, clean protocols, and steady regional trust.
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
          Families choose a hospital on trust and clarity. Below we strictly separate
          publicly verified Google listing data from hospital-supplied operational
          targets so patients always know where every figure originates.
        </p>
      </header>

      {/* Section 1: Verified Public Ratings */}
      <section className="py-12 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
            01. Verified Public Listing Figures
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
            <CheckCircle2 className="h-3.5 w-3.5" />
            Source: Google Maps Public Profile
          </span>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {verifiedMetrics.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 theme-surface"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.sourceLabel}
              </p>
              <p className="mt-3 font-serif text-4xl font-medium tabular-nums text-slate-900 dark:text-slate-100">
                {item.value}
                {item.unit && (
                  <span className="ml-2 font-sans text-sm font-normal text-slate-500 dark:text-slate-400">
                    {item.unit}
                  </span>
                )}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {item.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.context}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Hospital-Supplied Operational Figures */}
      <section className="py-12 border-b border-slate-200 dark:border-slate-800">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
            02. Hospital-Supplied Operational Standards
          </h2>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
            <Info className="h-3.5 w-3.5" />
            Internal Targets · Replace with audited annual figures
          </span>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-3">
          {operationalMetrics.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1821] p-6 theme-surface"
            >
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {item.sourceLabel}
              </p>
              <p className="mt-3 font-serif text-4xl font-medium tabular-nums text-slate-900 dark:text-slate-100">
                {item.value}
                {item.unit && (
                  <span className="ml-2 font-sans text-sm font-normal text-slate-500 dark:text-slate-400">
                    {item.unit}
                  </span>
                )}
              </p>
              <h3 className="mt-2 text-sm font-semibold text-slate-800 dark:text-slate-200">
                {item.label}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {item.context}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Recovery & Infection-Control Benchmarks */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 sm:p-7 theme-surface">
            <h3 className="font-serif text-xl font-medium text-slate-900 dark:text-slate-100">
              Quality & Recovery Workflow Targets
            </h3>
            <p className="mt-1.5 text-xs text-slate-500 dark:text-slate-400">
              Hospital-supplied operational indicators guiding day-to-day sterilization and
              minimally invasive recovery (illustrative baselines ready for audit updates).
            </p>
            <div className="mt-6 space-y-5">
              {RECOVERY_BENCHMARKS.map((row) => (
                <div key={row.label}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className="font-medium text-slate-800 dark:text-slate-200">
                      {row.label}
                    </span>
                    <span className="font-mono text-xs font-medium tabular-nums text-[#0F5C66] dark:text-[#4AB3BF] shrink-0">
                      {row.percent}%
                    </span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className="h-full rounded-full bg-[#0F5C66] dark:bg-[#4AB3BF] transition-all duration-300"
                      style={{ width: `${row.percent}%` }}
                    />
                  </div>
                  <p className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">
                    {row.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <MediaSlot
              src={GENERATED_MEDIA.surgicalSuite.src}
              alt={GENERATED_MEDIA.surgicalSuite.alt}
              slotId={GENERATED_MEDIA.surgicalSuite.slotId}
              slotLabel="Sterilization & OT suite (AI placeholder · 4:3)"
              aspectClass="aspect-[4/3]"
            />
            <MediaSlot
              src={GENERATED_MEDIA.patientWard.src}
              alt={GENERATED_MEDIA.patientWard.alt}
              slotId={GENERATED_MEDIA.patientWard.slotId}
              slotLabel="Clean recovery room (AI placeholder · 4:3)"
              aspectClass="aspect-[4/3]"
            />
            <div className="sm:col-span-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 theme-surface">
              <strong className="font-semibold text-slate-900 dark:text-slate-100">
                Infection-Control Focus:
              </strong>{' '}
              Dedicated autoclave sterilization cycles, colour-coded biomedical waste
              segregation, frequent surface disinfection across outpatient benches and wards,
              and hand-hygiene reminders at every nursing station.
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Minimally Invasive Recovery Timeline */}
      <section className="py-12 border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-xl">
          <h2 className="font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
            03. Shorter-Stay Surgical Care Timeline
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            How our surgical and nursing desk keeps families informed from first
            consultation to post-discharge recovery at home.
          </p>
        </div>

        <ol className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {CARE_TIMELINE.map((stage) => (
            <li
              key={stage.step}
              className="flex flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-5 theme-surface"
            >
              <div>
                <span className="font-mono text-xs font-medium tabular-nums text-[#0F5C66] dark:text-[#4AB3BF]">
                  Step {stage.step}
                </span>
                <h3 className="mt-2.5 font-serif text-lg font-medium text-slate-900 dark:text-slate-100">
                  {stage.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {stage.description}
                </p>
              </div>
              <p className="mt-4 pt-3 border-t border-slate-200/80 dark:border-slate-800 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {stage.standardNote}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 4: Community Health Outreach */}
      <section className="pt-12">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <h2 className="font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
              04. Community Health Outreach in Giridih
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              Preventive screening and caregiver education aimed at helping local
              families act early rather than waiting for complications.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Browse Services
            </button>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-[#0F5C66] px-4 text-xs font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors cursor-pointer"
            >
              Book Consultation
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-5 sm:p-6 theme-surface">
          <div className="lg:col-span-7">
            <MediaSlot
              src={REAL_MEDIA.bloodDonationCamp.src}
              alt={REAL_MEDIA.bloodDonationCamp.alt}
              slotId={REAL_MEDIA.bloodDonationCamp.slotId}
              slotLabel={REAL_MEDIA.bloodDonationCamp.slotLabel}
              aspectClass="aspect-[16/9]"
              objectPositionClass={REAL_MEDIA.bloodDonationCamp.objectPositionClass}
            />
          </div>
          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
              Featured Community Event · Nov 2025
            </p>
            <h3 className="mt-2 font-serif text-xl sm:text-2xl font-medium text-slate-900 dark:text-slate-100">
              {REAL_MEDIA.bloodDonationCamp.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {REAL_MEDIA.bloodDonationCamp.caption}
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OUTREACH_INITIATIVES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 theme-surface"
            >
              <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {item.frequency}
              </p>
              <h3 className="mt-2 font-serif text-lg font-medium text-slate-900 dark:text-slate-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
