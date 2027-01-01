import { useState } from 'react';
import { Calendar, Phone } from 'lucide-react';
import { DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';
import { MediaSlot } from '../components/MediaSlot';

interface DoctorsPageProps {
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
}

const MODE_FILTERS = ['All Modes', 'In-Person OPD', 'Follow-Up', '24/7 On-Call'] as const;
type ModeFilter = (typeof MODE_FILTERS)[number];

export function DoctorsPage({ onOpenBooking }: DoctorsPageProps) {
  const [selectedDept, setSelectedDept] = useState<string>('All');
  const [selectedMode, setSelectedMode] = useState<ModeFilter>('All Modes');

  const deptOptions = ['All', ...Array.from(new Set(DOCTORS.map((d) => d.departmentName)))];

  const filteredDoctors = DOCTORS.filter((doc) => {
    const matchesDept = selectedDept === 'All' || doc.departmentName === selectedDept;
    const matchesMode =
      selectedMode === 'All Modes' ||
      doc.consultationModes.includes(
        selectedMode as 'In-Person OPD' | 'Follow-Up' | '24/7 On-Call'
      );
    return matchesDept && matchesMode;
  });

  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl pb-8 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
          Doctors & Specialists
        </p>
        <h1 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100">
          Clinical teams organized by specialty and visit mode.
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
          Clinician profiles and AI portraits below are clearly marked replaceable
          placeholders ready to be swapped with verified Sri Sai Hospital faculty names,
          registration numbers, and photography. Call{' '}
          <a
            href={HOSPITAL_INFO.phoneHref}
            className="font-mono font-medium underline text-[#0F5C66] dark:text-[#4AB3BF]"
          >
            {HOSPITAL_INFO.phoneDisplay}
          </a>{' '}
          to confirm exact daily OPD schedules.
        </p>
      </header>

      {/* Filters */}
      <div className="mt-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="inline-flex flex-wrap items-center gap-1 rounded-lg bg-slate-200/70 dark:bg-slate-800/80 p-1">
          {MODE_FILTERS.map((mode) => {
            const active = selectedMode === mode;
            return (
              <button
                key={mode}
                type="button"
                onClick={() => setSelectedMode(mode)}
                className={`rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-[#192734] dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                {mode}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-3">
          <label
            htmlFor="dept-filter"
            className="text-xs font-medium text-slate-500 dark:text-slate-400 whitespace-nowrap"
          >
            Department
          </label>
          <select
            id="dept-filter"
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="h-10 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3 text-xs font-medium text-slate-800 dark:text-slate-200 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
          >
            {deptOptions.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Doctors Grid */}
      {filteredDoctors.length === 0 ? (
        <div className="mt-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-10 text-center">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            No clinicians match the selected department and consultation mode.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedDept('All');
              setSelectedMode('All Modes');
            }}
            className="mt-4 rounded-lg bg-[#0F5C66] px-4 py-2 text-xs font-medium text-white dark:bg-[#4AB3BF] dark:text-[#0B1218] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredDoctors.map((doc) => (
            <article
              key={doc.id}
              className="flex h-full flex-col justify-between rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-5 theme-surface"
            >
              <div>
                <MediaSlot
                  src={doc.portraitSrc}
                  alt={doc.name}
                  slotId={doc.slotId}
                  slotLabel={doc.slotLabel}
                  monogram={doc.initials}
                  aspectClass="aspect-[3/4]"
                />

                <div className="mt-5">
                  <p className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    {doc.departmentName}
                  </p>
                  <h2 className="mt-1 font-serif text-xl font-medium text-slate-900 dark:text-slate-100">
                    {doc.name}
                  </h2>
                  <p className="mt-0.5 text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
                    {doc.credentials}
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {doc.bio}
                  </p>
                </div>

                <dl className="mt-4 space-y-2 border-t border-slate-200/80 dark:border-slate-800 pt-4 text-xs">
                  <div>
                    <dt className="inline text-slate-500 dark:text-slate-400">Focus: </dt>
                    <dd className="inline text-slate-800 dark:text-slate-200">
                      {doc.interests.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-500 dark:text-slate-400">Modes: </dt>
                    <dd className="inline text-slate-800 dark:text-slate-200">
                      {doc.consultationModes.join(' · ')}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-500 dark:text-slate-400">Schedule: </dt>
                    <dd className="inline text-slate-700 dark:text-slate-300">
                      {doc.scheduleLabel}
                    </dd>
                  </div>
                  <div>
                    <dt className="inline text-slate-500 dark:text-slate-400">Languages: </dt>
                    <dd className="inline text-slate-700 dark:text-slate-300">{doc.languages}</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-6 flex items-center gap-2.5 pt-4 border-t border-slate-200/80 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() =>
                    onOpenBooking({
                      departmentId: doc.departmentId,
                      doctorId: doc.id,
                    })
                  }
                  className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0F5C66] px-3.5 text-xs font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5" />
                  Request Slot
                </button>
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  aria-label={`Call desk to confirm ${doc.name} timing`}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors shrink-0"
                >
                  <Phone className="h-3.5 w-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
