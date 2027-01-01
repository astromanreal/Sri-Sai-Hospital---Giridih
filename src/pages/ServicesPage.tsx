import { useState } from 'react';
import { ArrowRight, Phone, Check } from 'lucide-react';
import { DEPARTMENTS, HOSPITAL_INFO, REAL_MEDIA, DepartmentItem } from '../data/hospitalData';
import { MediaSlot } from '../components/MediaSlot';

interface ServicesPageProps {
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
}

type FilterCategory = 'All' | DepartmentItem['category'];

const FILTERS: FilterCategory[] = [
  'All',
  'Surgical',
  'Medicine & Specialty',
  '24/7 Support',
];

export function ServicesPage({ onOpenBooking }: ServicesPageProps) {
  const [selectedFilter, setSelectedFilter] = useState<FilterCategory>('All');

  const visibleDepartments =
    selectedFilter === 'All'
      ? DEPARTMENTS
      : DEPARTMENTS.filter((dept) => dept.category === selectedFilter);

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl pb-8 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
          Services & Offerings
        </p>
        <h1 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100">
          Seven coordinated departments with clear preparation notes.
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
          Filter by specialty below to see what to expect during your visit, which reports
          to bring, and how to schedule directly with our Bageria Road reception desk.
        </p>
      </header>

      {/* Filter Bar */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Filter departments"
          className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 p-1"
        >
          {FILTERS.map((cat) => {
            const active = selectedFilter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedFilter(cat)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#192734] dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <p className="text-xs tabular-nums text-slate-500 dark:text-slate-400">
          Showing {visibleDepartments.length} of {DEPARTMENTS.length} departments
        </p>
      </div>

      {/* Department Detailed Cards */}
      <div className="mt-10 space-y-8">
        {visibleDepartments.map((dept) => (
          <article
            key={dept.id}
            id={dept.id}
            className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 sm:p-8 theme-surface"
          >
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
              {/* Left Info + What to Expect */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                  <span className="font-mono tabular-nums">{dept.code}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dept.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dept.visitMode}</span>
                  <span aria-hidden="true">·</span>
                  <span>{dept.typicalDuration}</span>
                </div>

                <h2 className="mt-2.5 font-serif text-2xl sm:text-[28px] font-medium text-slate-900 dark:text-slate-100">
                  {dept.name}
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {dept.overview}
                </p>

                <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-2 pt-6 border-t border-slate-200/80 dark:border-slate-800">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-slate-800 dark:text-slate-200">
                      What to Expect
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {dept.whatToExpect.map((point) => (
                        <li key={point} className="flex items-start gap-2.5">
                          <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-slate-800 dark:text-slate-200">
                      Preparation Notes
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      {dept.prepNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400 dark:bg-slate-500"
                          />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  {dept.id === 'emergency-casualty' ? (
                    <>
                      <a
                        href={HOSPITAL_INFO.phoneHref}
                        className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F5C66] px-4 text-xs font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap"
                      >
                        <Phone className="h-3.5 w-3.5" />
                        Call Casualty Desk ({HOSPITAL_INFO.phoneDisplay})
                      </a>
                      <button
                        type="button"
                        onClick={() => onOpenBooking({ departmentId: dept.id })}
                        className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                      >
                        Request non-urgent callback
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenBooking({ departmentId: dept.id })}
                      className="inline-flex h-10 items-center gap-2 rounded-lg bg-[#0F5C66] px-4 text-xs font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Book {dept.name.split('&')[0].trim()} Visit
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Right Replaceable Media Slot */}
              <div className="lg:col-span-4">
                {dept.media && (
                  <MediaSlot
                    src={dept.media.src}
                    alt={dept.media.alt}
                    slotId={dept.media.slotId}
                    slotLabel={dept.media.slotLabel}
                    monogram={dept.media.monogram}
                    aspectClass="aspect-[4/3]"
                  />
                )}
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Real In-House Diagnostics & Sample Collection */}
      <section
        id="diagnostics-lab"
        className="mt-12 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 sm:p-8 theme-surface"
      >
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
            Real Facility Photos · Diagnostics Support
          </p>
          <h2 className="mt-1.5 font-serif text-2xl sm:text-[28px] font-medium text-slate-900 dark:text-slate-100">
            In-House Sample Collection & Microscopy
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            On-site specimen intake and routine clinical microscopy supporting hematology,
            biochemistry, microbiology, and serology orders across our surgical and
            outpatient departments.
          </p>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-6 md:grid-cols-12 md:items-start">
          <div className="md:col-span-7">
            <MediaSlot
              src={REAL_MEDIA.sampleCollectionDesk.src}
              alt={REAL_MEDIA.sampleCollectionDesk.alt}
              slotId={REAL_MEDIA.sampleCollectionDesk.slotId}
              slotLabel={REAL_MEDIA.sampleCollectionDesk.slotLabel}
              aspectClass="aspect-[4/3]"
              objectPositionClass={REAL_MEDIA.sampleCollectionDesk.objectPositionClass}
            />
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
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
            <p className="mt-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {REAL_MEDIA.microscopyLab.caption}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
