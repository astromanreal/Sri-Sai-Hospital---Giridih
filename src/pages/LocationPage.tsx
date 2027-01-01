import { MapPin, Phone, Clock, ExternalLink, Navigation } from 'lucide-react';
import { HOSPITAL_INFO, LANDMARK_NOTES } from '../data/hospitalData';
import { HospitalMap } from '../components/HospitalMap';

interface LocationPageProps {
  onOpenBooking: (preset?: { departmentId?: string; doctorId?: string }) => void;
  quotaExceeded: boolean;
  apiKeyPresent: boolean;
}

export function LocationPage({
  onOpenBooking,
  quotaExceeded,
  apiKeyPresent,
}: LocationPageProps) {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <header className="max-w-3xl pb-8 border-b border-slate-200 dark:border-slate-800">
        <p className="text-xs font-medium tracking-wide text-[#0F5C66] dark:text-[#4AB3BF]">
          Location & Directions
        </p>
        <h1 className="mt-2.5 font-serif text-[clamp(2rem,3.6vw,3rem)] font-medium leading-[1.12] tracking-tight text-slate-900 dark:text-slate-100">
          G D, Bageria Road, Borough, Giridih.
        </h1>
        <p className="mt-4 text-[15px] leading-[1.7] text-slate-600 dark:text-slate-300">
          Interactive satellite view pinned to Sri Sai Hospital - Giridih at a moderate
          zoom level so surrounding Giridih neighbourhoods and approach roads are easy to
          orient at a glance. Toggle between Satellite, Hybrid Labels, and Street Map
          anytime.
        </p>
      </header>

      {/* Main Map + Contact Sidebar */}
      <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-8">
          <HospitalMap
            heightClass="h-[480px] sm:h-[520px]"
            initialZoom={15}
            showLayerControls
            quotaExceeded={quotaExceeded}
            apiKeyPresent={apiKeyPresent}
          />
          <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">
            Default layer: Satellite · Moderate zoom (15) showing surrounding city roads.
            Coordinates:{' '}
            <span className="font-mono tabular-nums">
              {HOSPITAL_INFO.coordinates.lat}, {HOSPITAL_INFO.coordinates.lng}
            </span>
          </p>
        </div>

        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 theme-surface">
            <h2 className="font-serif text-xl font-medium text-slate-900 dark:text-slate-100">
              Hospital Contact & Hours
            </h2>

            <dl className="mt-5 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Address
                  </dt>
                  <dd className="mt-0.5 text-slate-800 dark:text-slate-200">
                    {HOSPITAL_INFO.address}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Hours
                  </dt>
                  <dd className="mt-0.5 font-medium text-slate-900 dark:text-slate-100">
                    {HOSPITAL_INFO.hoursLabel}
                  </dd>
                  <dd className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                    Emergency & Casualty 24×7. Call ahead to confirm visiting consultant
                    OPD hours.
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#0F5C66] dark:text-[#4AB3BF]" />
                <div>
                  <dt className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    24-Hour Desk Phone
                  </dt>
                  <dd className="mt-0.5">
                    <a
                      href={HOSPITAL_INFO.phoneHref}
                      className="font-mono text-base font-medium tabular-nums text-[#0F5C66] dark:text-[#4AB3BF] hover:underline"
                    >
                      {HOSPITAL_INFO.phoneDisplay}
                    </a>
                  </dd>
                </div>
              </div>
            </dl>

            <div className="mt-6 space-y-2.5">
              <a
                href={HOSPITAL_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#0F5C66] px-4 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap"
              >
                <Navigation className="h-4 w-4" />
                Get Google Maps Directions
              </a>

              <a
                href={HOSPITAL_INFO.phoneHref}
                className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-slate-300 dark:border-slate-700 px-4 text-sm font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                Call Desk ({HOSPITAL_INFO.phoneDisplay})
              </a>

              <a
                href={HOSPITAL_INFO.mapsPlaceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-full items-center justify-center gap-1.5 text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF] hover:underline"
              >
                Open Listing on Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0F1821] p-6 theme-surface">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Planning a Routine Visit?
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              Request your preferred morning or evening slot online first, and our desk
              will call back to confirm specialist availability.
            </p>
            <button
              type="button"
              onClick={() => onOpenBooking()}
              className="mt-4 inline-flex h-10 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-4 text-xs font-medium text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
            >
              Book Visit Online
            </button>
          </div>
        </aside>
      </div>

      {/* Landmark & Arrival Notes */}
      <section className="mt-14 pt-10 border-t border-slate-200 dark:border-slate-800">
        <h2 className="font-serif text-2xl font-medium text-slate-900 dark:text-slate-100">
          Arrival & Landmark Notes
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {LANDMARK_NOTES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#121C26] p-6 theme-surface"
            >
              <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
