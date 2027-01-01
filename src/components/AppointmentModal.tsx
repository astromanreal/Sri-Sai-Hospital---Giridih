import React, { useState, useEffect } from 'react';
import { X, CheckCircle2, Phone, AlertCircle } from 'lucide-react';
import { DEPARTMENTS, DOCTORS, HOSPITAL_INFO } from '../data/hospitalData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  presetDepartmentId?: string;
  presetDoctorId?: string;
}

interface StoredRequest {
  refId: string;
  fullName: string;
  phone: string;
  departmentName: string;
  doctorName: string;
  preferredDate: string;
  slot: string;
  createdAt: string;
}

const STORAGE_KEY = 'sri-sai-appointment-requests';

export function AppointmentModal({
  isOpen,
  onClose,
  presetDepartmentId,
  presetDoctorId,
}: AppointmentModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [departmentId, setDepartmentId] = useState(DEPARTMENTS[0].id);
  const [doctorId, setDoctorId] = useState('');
  const [preferredDate, setPreferredDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [slot, setSlot] = useState('Morning (9:00 AM – 12:30 PM)');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState<StoredRequest | null>(null);

  useEffect(() => {
    if (isOpen) {
      setError(null);
      setSubmitted(null);
      if (presetDepartmentId) {
        setDepartmentId(presetDepartmentId);
      }
      if (presetDoctorId) {
        const doc = DOCTORS.find((d) => d.id === presetDoctorId);
        setDoctorId(presetDoctorId);
        if (doc) setDepartmentId(doc.departmentId);
      } else {
        setDoctorId('');
      }
    }
  }, [isOpen, presetDepartmentId, presetDoctorId]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setError('Please enter the patient’s full name.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 12) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }
    if (!preferredDate) {
      setError('Please choose a preferred visit date.');
      return;
    }

    const dept = DEPARTMENTS.find((d) => d.id === departmentId) ?? DEPARTMENTS[0];
    const doc = DOCTORS.find((d) => d.id === doctorId);
    const refId = `SSH-${String(Date.now()).slice(-5)}`;

    const record: StoredRequest = {
      refId,
      fullName: cleanedName,
      phone: digitsOnly,
      departmentName: dept.name,
      doctorName: doc ? doc.name : 'First available specialist',
      preferredDate,
      slot,
      createdAt: new Date().toLocaleString('en-IN'),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: StoredRequest[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([record, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota errors
    }

    setError(null);
    setSubmitted(record);
    setFullName('');
    setPhone('');
    setNotes('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-lg flex-col bg-white dark:bg-[#0F1821] shadow-2xl border-l border-slate-200 dark:border-slate-800 theme-surface">
        {/* Drawer header */}
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 dark:border-slate-800 px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#0F5C66] dark:text-[#4AB3BF]">
              Outpatient Visit Request
            </p>
            <h2
              id="booking-drawer-title"
              className="mt-0.5 font-serif text-2xl font-medium text-slate-900 dark:text-slate-100"
            >
              Book a Visit
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment drawer"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submitted ? (
            <div className="space-y-6">
              <div className="rounded-xl border border-[#0F5C66]/25 dark:border-[#4AB3BF]/30 bg-[#F0F9FA] dark:bg-[#0F272D] p-5">
                <div className="flex items-center gap-2.5 text-[#0F5C66] dark:text-[#4AB3BF]">
                  <CheckCircle2 className="h-5 w-5 shrink-0" />
                  <span className="text-sm font-semibold">Request saved locally for confirmation</span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                  Reference ID:{' '}
                  <span className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                    {submitted.refId}
                  </span>
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  This preview stores your visit request in your browser only and does not
                  transmit patient records. To confirm your exact slot with the reception desk,
                  please call{' '}
                  <a
                    href={HOSPITAL_INFO.phoneHref}
                    className="font-mono font-semibold underline text-[#0F5C66] dark:text-[#4AB3BF]"
                  >
                    {HOSPITAL_INFO.phoneDisplay}
                  </a>
                  .
                </p>
              </div>

              <dl className="divide-y divide-slate-200 dark:divide-slate-800 border-y border-slate-200 dark:border-slate-800 text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Patient</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100 text-right">
                    {submitted.fullName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Phone</dt>
                  <dd className="font-mono tabular-nums text-slate-900 dark:text-slate-100 text-right">
                    {submitted.phone}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Department</dt>
                  <dd className="text-slate-900 dark:text-slate-100 text-right">
                    {submitted.departmentName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Clinician</dt>
                  <dd className="text-slate-900 dark:text-slate-100 text-right">
                    {submitted.doctorName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-slate-500 dark:text-slate-400">Preferred Slot</dt>
                  <dd className="text-slate-900 dark:text-slate-100 text-right tabular-nums">
                    {submitted.preferredDate} · {submitted.slot}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-3">
                <a
                  href={HOSPITAL_INFO.phoneHref}
                  className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-lg bg-[#0F5C66] px-4 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors whitespace-nowrap"
                >
                  <Phone className="h-4 w-4" />
                  Call Desk Now
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-slate-300 dark:border-slate-700 px-5 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {/* Emergency caution */}
              <div className="rounded-lg border border-amber-200 dark:border-amber-900/60 bg-amber-50/80 dark:bg-amber-950/30 p-3.5 text-xs leading-relaxed text-amber-950 dark:text-amber-200">
                <div className="flex items-start gap-2">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-700 dark:text-amber-400" />
                  <span>
                    For urgent or emergency symptoms, do not use this form. Visit our 24/7
                    casualty desk on Bageria Road or call{' '}
                    <a href={HOSPITAL_INFO.phoneHref} className="font-mono font-semibold underline">
                      {HOSPITAL_INFO.phoneDisplay}
                    </a>
                    .
                  </span>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 dark:border-red-900/60 bg-red-50 dark:bg-red-950/40 px-3.5 py-2.5 text-xs font-medium text-red-800 dark:text-red-200"
                >
                  {error}
                </div>
              )}

              <div>
                <label
                  htmlFor="bk-name"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Patient Full Name
                </label>
                <input
                  id="bk-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Enter patient name"
                  className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="bk-phone"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Mobile Number
                </label>
                <input
                  id="bk-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="10-digit Indian mobile number"
                  className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3.5 text-sm font-mono tabular-nums text-slate-900 dark:text-slate-100 placeholder:font-sans placeholder:text-slate-400 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bk-dept"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Department
                  </label>
                  <select
                    id="bk-dept"
                    value={departmentId}
                    onChange={(e) => setDepartmentId(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3 text-sm text-slate-900 dark:text-slate-100 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                  >
                    {DEPARTMENTS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="bk-doc"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Preferred Clinician
                  </label>
                  <select
                    id="bk-doc"
                    value={doctorId}
                    onChange={(e) => setDoctorId(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3 text-sm text-slate-900 dark:text-slate-100 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                  >
                    <option value="">First available specialist</option>
                    {DOCTORS.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bk-date"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Preferred Date
                  </label>
                  <input
                    id="bk-date"
                    type="date"
                    required
                    value={preferredDate}
                    onChange={(e) => setPreferredDate(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3.5 text-sm tabular-nums text-slate-900 dark:text-slate-100 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bk-slot"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Preferred Time Window
                  </label>
                  <select
                    id="bk-slot"
                    value={slot}
                    onChange={(e) => setSlot(e.target.value)}
                    className="w-full h-11 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3 text-sm text-slate-900 dark:text-slate-100 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none"
                  >
                    <option>Morning (9:00 AM – 12:30 PM)</option>
                    <option>Afternoon (12:30 PM – 4:00 PM)</option>
                    <option>Evening (4:00 PM – 8:00 PM)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="bk-notes"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Brief Visit Reason (Optional)
                </label>
                <textarea
                  id="bk-notes"
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Example: follow-up consultation, routine immunization, surgical opinion (avoid sharing sensitive records here)"
                  className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#121C26] px-3.5 py-2.5 text-sm text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:border-[#0F5C66] dark:focus:border-[#4AB3BF] focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#0F5C66] px-5 text-sm font-medium text-white hover:bg-[#0B4A52] dark:bg-[#4AB3BF] dark:text-[#0B1218] dark:hover:bg-[#7ECAD4] transition-colors cursor-pointer"
              >
                Submit Appointment Request
              </button>

              <p className="text-[11px] leading-relaxed text-slate-500 dark:text-slate-400">
                Appointments are confirmed by telephone callback from the Sri Sai Hospital desk.
                In this web demo, requests are saved privately to your browser’s local storage.
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
