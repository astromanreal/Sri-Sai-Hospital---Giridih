import { Phone, MapPin, Clock, ExternalLink } from 'lucide-react';
import { HOSPITAL_INFO, PageRoute } from '../data/hospitalData';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
}

const LINKS: { id: PageRoute; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'outcomes', label: 'Positive Impact & Care Outcomes' },
  { id: 'services', label: 'Services & Offerings' },
  { id: 'doctors', label: 'Doctors & Specialists' },
  { id: 'reviews', label: 'Multi-Source Ratings & Reviews' },
  { id: 'location', label: 'Location & Directions' },
];

export function Footer({ onNavigate, onOpenBooking }: FooterProps) {
  return (
    <footer className="mt-20 border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F1821] theme-surface">
      <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8">
        {/* 24/7 Emergency-Ready Top Band */}
        <div className="flex flex-col gap-6 pb-10 border-b border-slate-200 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
              24-Hour Hospital Desk · Giridih
            </p>
            <h2 className="mt-1.5 font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
              Need immediate assistance or planning a family visit?
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={HOSPITAL_INFO.phoneHref}
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-[#0F5C66] px-5 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap"
            >
              <Phone className="h-4 w-4" />
              <span className="font-mono tabular-nums">{HOSPITAL_INFO.phoneDisplay}</span>
            </a>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="inline-flex h-11 items-center rounded-lg border border-slate-300 dark:border-slate-700 px-5 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap cursor-pointer"
            >
              Request Appointment
            </button>
          </div>
        </div>

        {/* Footer columns */}
        <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-serif text-xl font-medium text-slate-900 dark:text-slate-100">
              {HOSPITAL_INFO.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Calm, attentive surgical and multi-specialty hospital care for families across
              Giridih and surrounding Jharkhand communities.
            </p>
            <dl className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <dd>{HOSPITAL_INFO.address}</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <dd>{HOSPITAL_INFO.hoursLabel}</dd>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <dd className="font-mono tabular-nums">{HOSPITAL_INFO.phoneDisplay}</dd>
              </div>
            </dl>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Hospital Pages
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="text-slate-700 hover:text-[#0F5C66] dark:text-slate-300 dark:hover:text-[#4AB3BF] transition-colors cursor-pointer text-left"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-xs font-semibold tracking-wide text-slate-500 dark:text-slate-400">
              Public Listing & Maps
            </p>
            <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <p className="tabular-nums">
                <span className="font-semibold text-slate-900 dark:text-slate-100">
                  {HOSPITAL_INFO.googleRating} / 5
                </span>{' '}
                · {HOSPITAL_INFO.googleReviewCount} Google reviews
              </p>
              <a
                href={HOSPITAL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[#0F5C66] dark:text-[#4AB3BF] hover:underline font-medium"
              >
                Open Google Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <p className="pt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                Map views powered by Google Maps Platform. Use is subject to the{' '}
                <a
                  href="https://cloud.google.com/maps-platform/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Google Maps Terms of Service
                </a>{' '}
                and{' '}
                <a
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-slate-700 dark:hover:text-slate-200"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Medical Disclaimer */}
        <div className="mt-4 border-t border-slate-200 dark:border-slate-800 pt-6 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
          <p className="max-w-3xl text-xs leading-relaxed text-slate-500 dark:text-slate-400">
            <strong className="font-semibold text-slate-700 dark:text-slate-300">
              Medical Disclaimer:
            </strong>{' '}
            This website provides general hospital information, department overviews, and
            appointment request forms for convenience. It does not provide medical advice,
            clinical diagnosis, or emergency triage. For life-threatening or acute emergencies
            (chest pain, severe bleeding, breathing difficulty, sudden weakness), visit the
            nearest emergency department immediately or call the hospital desk directly at{' '}
            <span className="font-mono tabular-nums">{HOSPITAL_INFO.phoneDisplay}</span>.
          </p>
          <p className="shrink-0 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} {HOSPITAL_INFO.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
