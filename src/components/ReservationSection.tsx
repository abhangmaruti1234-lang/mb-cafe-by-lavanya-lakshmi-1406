import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Camera, CheckCircle2, Clock, MessageCircle, Phone } from 'lucide-react';
import { CAFE_INFO, INSTAGRAM_HIGHLIGHTS, OPENING_HOURS } from '../data/cafeData';
import { SafeImage } from './SafeImage';

interface ReservationEntry {
  id: string;
  customerName: string;
  mobile: string;
  date: string;
  time: string;
  guests: string;
  notes: string;
  submittedAt: string;
}

const STORAGE_KEY = 'mbs_cafe_recent_enquiry';

interface FormErrors {
  customerName?: string;
  mobile?: string;
  date?: string;
  time?: string;
  guests?: string;
}

function getLocalTodayString(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function normalizeIndianMobile(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    return digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    return digits.slice(1);
  }
  return digits;
}

function buildWhatsappEnquiryUrl(details: {
  customerName?: string;
  guests?: string;
  date?: string;
  time?: string;
  mobile?: string;
  notes?: string;
}): string {
  const parts = [
    "Hello MB's Cafe, I would like to enquire about a table reservation.",
    details.customerName?.trim() ? `Name: ${details.customerName.trim()}.` : '',
    details.mobile?.trim() ? `Mobile: ${details.mobile.trim()}.` : '',
    details.guests?.trim() ? `Guests: ${details.guests.trim()}.` : '',
    details.date?.trim() ? `Date: ${details.date.trim()}.` : '',
    details.time?.trim() ? `Time: ${details.time.trim()}.` : '',
    details.notes?.trim() ? `Requests: ${details.notes.trim()}.` : '',
  ].filter(Boolean);
  return `${CAFE_INFO.whatsappBase}?text=${encodeURIComponent(parts.join(' '))}`;
}

function getHoursHint(selectedDate: string, selectedTime: string): string | null {
  if (!selectedDate || !selectedTime) return null;
  const [year, month, day] = selectedDate.split('-').map(Number);
  if (!year || !month || !day) return null;
  const dayOfWeek = new Date(year, month - 1, day).getDay();
  const isThursday = dayOfWeek === 4;
  if (isThursday && selectedTime < '15:00') {
    return "Note: On Thursdays, MB's Cafe opens at 3:00 PM (3:00 PM – 10:30 PM).";
  }
  if (selectedTime < '10:00' || selectedTime > '22:30') {
    return "Note: MB's Cafe regular hours are 10:00 AM – 10:30 PM (Thursday from 3:00 PM).";
  }
  return null;
}

export const ReservationSection: React.FC = () => {
  const [customerName, setCustomerName] = useState('');
  const [mobile, setMobile] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const [lastEnquiry, setLastEnquiry] = useState<ReservationEntry | null>(null);

  const formRef = useRef<HTMLFormElement | null>(null);
  const todayStr = useMemo(() => getLocalTodayString(), []);
  const hoursHint = useMemo(() => getHoursHint(date, time), [date, time]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<ReservationEntry> | null;
        if (
          parsed &&
          typeof parsed.customerName === 'string' &&
          typeof parsed.mobile === 'string' &&
          typeof parsed.date === 'string' &&
          typeof parsed.time === 'string' &&
          typeof parsed.guests === 'string'
        ) {
          setLastEnquiry({
            id: typeof parsed.id === 'string' ? parsed.id : 'saved',
            customerName: parsed.customerName,
            mobile: parsed.mobile,
            date: parsed.date,
            time: parsed.time,
            guests: parsed.guests,
            notes: typeof parsed.notes === 'string' ? parsed.notes : '',
            submittedAt: typeof parsed.submittedAt === 'string' ? parsed.submittedAt : '',
          });
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const whatsappHref = useMemo(
    () =>
      buildWhatsappEnquiryUrl({
        customerName,
        guests,
        date,
        time,
        mobile: normalizeIndianMobile(mobile),
        notes,
      }),
    [customerName, guests, date, time, mobile, notes]
  );

  const savedWhatsappHref = useMemo(() => {
    if (!lastEnquiry) return CAFE_INFO.whatsappBase;
    return buildWhatsappEnquiryUrl({
      customerName: lastEnquiry.customerName,
      mobile: lastEnquiry.mobile,
      guests: lastEnquiry.guests,
      date: lastEnquiry.date,
      time: lastEnquiry.time,
      notes: lastEnquiry.notes,
    });
  }, [lastEnquiry]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const normalizedPhone = normalizeIndianMobile(mobile);
    const parsedGuests = Number(guests);
    const nextErrors: FormErrors = {};

    if (customerName.trim().length < 2) {
      nextErrors.customerName = 'Please enter your name (at least 2 characters).';
    }
    if (!/^\d{10}$/.test(normalizedPhone)) {
      nextErrors.mobile = 'Please enter a valid 10-digit mobile number.';
    }
    const currentTodayStr = getLocalTodayString();
    if (!date.trim()) {
      nextErrors.date = 'Please select a reservation date.';
    } else if (date < currentTodayStr) {
      nextErrors.date = 'Please choose today or a future date.';
    }
    if (!time.trim()) {
      nextErrors.time = 'Please select a preferred time.';
    }
    if (!guests.trim() || !Number.isInteger(parsedGuests) || parsedGuests < 1 || parsedGuests > 30) {
      nextErrors.guests = 'Please enter a whole number of guests between 1 and 30.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      const firstInvalidField = Object.keys(nextErrors)[0];
      window.requestAnimationFrame(() => {
        const el = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`);
        el?.focus();
      });
      return;
    }

    const entry: ReservationEntry = {
      id: Date.now().toString(36),
      customerName: customerName.trim(),
      mobile: normalizedPhone,
      date: date.trim(),
      time: time.trim(),
      guests: String(parsedGuests),
      notes: notes.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setLastEnquiry(entry);
    setSubmitted(true);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entry));
    } catch {
      // Ignore storage errors
    }

    setCustomerName('');
    setMobile('');
    setDate('');
    setTime('');
    setGuests('');
    setNotes('');
  };

  return (
    <section
      id="reservation"
      className="bg-light-surface-container-low py-section lg:py-section-lg"
    >
      <div className="max-w-7xl mx-auto px-page-margin grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
        <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
          <div className="bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="w-10 h-10 rounded-full bg-orange-tint text-light-accent flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5" aria-hidden="true" />
                </span>
                <h3 className="font-headline text-headline-sm text-espresso">Opening Hours</h3>
              </div>
              <span className="rounded-full bg-teal-tint text-light-secondary px-3 py-1 font-label text-label-sm whitespace-nowrap">
                Open All 7 Days
              </span>
            </div>

            <dl className="flex flex-col gap-1.5 font-body text-body-md">
              {OPENING_HOURS.map((row) =>
                row.special ? (
                  <div
                    key={row.day}
                    className="flex justify-between items-center py-2.5 px-3 rounded-md bg-amber-tint border border-golden-amber/50 my-0.5 gap-2"
                  >
                    <dt className="font-label text-espresso flex items-center gap-2 flex-wrap">
                      <span>{row.day}</span>
                      <span className="rounded-full bg-light-accent text-light-on-accent px-2 py-0.5 font-label text-label-sm whitespace-nowrap">
                        {row.badge}
                      </span>
                    </dt>
                    <dd className="font-label text-light-accent tabular-nums whitespace-nowrap">
                      {row.hours}
                    </dd>
                  </div>
                ) : (
                  <div
                    key={row.day}
                    className="flex justify-between items-center py-2 px-2 border-b border-light-outline-variant/40 last:border-b-0 gap-2"
                  >
                    <dt className="text-light-on-surface-variant">{row.day}</dt>
                    <dd className="font-label text-espresso tabular-nums whitespace-nowrap">
                      {row.hours}
                    </dd>
                  </div>
                )
              )}
            </dl>
          </div>

          <div className="bg-light-surface-card rounded-lg p-gutter-lg border border-light-outline-variant/40 shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-headline text-headline-sm text-espresso">On Instagram</h3>
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-label-sm text-light-secondary hover:underline whitespace-nowrap"
              >
                {CAFE_INFO.instagramHandle}
              </a>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {INSTAGRAM_HIGHLIGHTS.map((item) => (
                <a
                  key={item.alt}
                  href={CAFE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="aspect-square rounded overflow-hidden bg-light-surface-container block group"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    fallbackLabel="Instagram"
                  />
                </a>
              ))}
            </div>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Follow <strong className="text-espresso">{CAFE_INFO.instagramHandle}</strong> on
              Instagram for café updates, dishes, and celebrations in Chakan.
            </p>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-5 py-2.5 font-label text-label-md hover:bg-light-primary transition-colors duration-150"
            >
              <Camera className="w-4 h-4" aria-hidden="true" />
              <span>Follow {CAFE_INFO.instagramHandle}</span>
            </a>
          </div>
        </div>

        <div className="lg:col-span-7 bg-light-surface-card rounded-lg p-gutter-lg sm:p-gutter-xl border border-light-outline-variant/40 shadow-md flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-1.5">
            <span className="font-label text-label-md text-light-accent">
              Table Reservation Enquiry
            </span>
            <h2 className="font-headline text-headline-lg text-espresso">
              Your Table Is Waiting.
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Fill in your details to prepare your enquiry, then send it directly on WhatsApp or
              call{' '}
              <a
                href={CAFE_INFO.phoneTel}
                className="font-label text-light-secondary hover:underline tabular-nums"
              >
                {CAFE_INFO.phoneDisplay}
              </a>
              .
            </p>
          </div>

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
          >
            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-espresso">Customer Name *</span>
              <input
                name="customerName"
                type="text"
                autoComplete="name"
                maxLength={80}
                required
                aria-invalid={Boolean(errors.customerName)}
                aria-describedby={errors.customerName ? 'err-customerName' : undefined}
                value={customerName}
                onChange={(e) => {
                  setCustomerName(e.target.value);
                  if (errors.customerName) {
                    setErrors((prev) => ({ ...prev, customerName: undefined }));
                  }
                }}
                placeholder="Enter your full name"
                className="w-full rounded bg-light-surface border border-light-outline text-espresso placeholder:text-light-on-surface-variant/60 px-4 py-3 font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30 focus:outline-none"
              />
              {errors.customerName && (
                <span
                  id="err-customerName"
                  role="alert"
                  className="font-body text-body-sm text-light-error"
                >
                  {errors.customerName}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-espresso">Mobile Number *</span>
              <input
                name="mobile"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                maxLength={16}
                required
                aria-invalid={Boolean(errors.mobile)}
                aria-describedby={errors.mobile ? 'err-mobile' : undefined}
                value={mobile}
                onChange={(e) => {
                  setMobile(e.target.value);
                  if (errors.mobile) setErrors((prev) => ({ ...prev, mobile: undefined }));
                }}
                placeholder="10-digit mobile (or +91...)"
                className="w-full rounded bg-light-surface border border-light-outline text-espresso placeholder:text-light-on-surface-variant/60 px-4 py-3 font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30 focus:outline-none tabular-nums"
              />
              {errors.mobile && (
                <span id="err-mobile" role="alert" className="font-body text-body-sm text-light-error">
                  {errors.mobile}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-espresso">Reservation Date *</span>
              <input
                name="date"
                type="date"
                min={todayStr}
                required
                aria-invalid={Boolean(errors.date)}
                aria-describedby={errors.date ? 'err-date' : undefined}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  if (errors.date) setErrors((prev) => ({ ...prev, date: undefined }));
                }}
                className="w-full rounded bg-light-surface border border-light-outline text-espresso px-4 py-3 font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30 focus:outline-none"
              />
              {errors.date && (
                <span id="err-date" role="alert" className="font-body text-body-sm text-light-error">
                  {errors.date}
                </span>
              )}
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="font-label text-label-md text-espresso">Preferred Time *</span>
              <input
                name="time"
                type="time"
                required
                aria-invalid={Boolean(errors.time)}
                aria-describedby={errors.time ? 'err-time' : undefined}
                value={time}
                onChange={(e) => {
                  setTime(e.target.value);
                  if (errors.time) setErrors((prev) => ({ ...prev, time: undefined }));
                }}
                className="w-full rounded bg-light-surface border border-light-outline text-espresso px-4 py-3 font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30 focus:outline-none"
              />
              {errors.time && (
                <span id="err-time" role="alert" className="font-body text-body-sm text-light-error">
                  {errors.time}
                </span>
              )}
            </label>

            {hoursHint && (
              <div
                role="note"
                className="sm:col-span-2 rounded-md bg-amber-tint border border-golden-amber/50 px-3.5 py-2.5 text-body-sm text-espresso flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 text-light-accent shrink-0 mt-0.5" aria-hidden="true" />
                <span>{hoursHint}</span>
              </div>
            )}

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-espresso">Number of Guests *</span>
              <input
                name="guests"
                type="number"
                min="1"
                max="30"
                step="1"
                required
                aria-invalid={Boolean(errors.guests)}
                aria-describedby={errors.guests ? 'err-guests' : undefined}
                value={guests}
                onChange={(e) => {
                  setGuests(e.target.value);
                  if (errors.guests) setErrors((prev) => ({ ...prev, guests: undefined }));
                }}
                placeholder="e.g. 4"
                className="w-full rounded bg-light-surface border border-light-outline text-espresso placeholder:text-light-on-surface-variant/60 px-4 py-3 font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30 focus:outline-none tabular-nums"
              />
              {errors.guests && (
                <span id="err-guests" role="alert" className="font-body text-body-sm text-light-error">
                  {errors.guests}
                </span>
              )}
            </label>

            <label className="sm:col-span-2 flex flex-col gap-1.5">
              <span className="font-label text-label-md text-espresso">
                Special Requests (Optional)
              </span>
              <textarea
                name="notes"
                rows={3}
                maxLength={400}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Birthday table, seating preference, or celebration notes..."
                className="w-full rounded bg-light-surface border border-light-outline text-espresso placeholder:text-light-on-surface-variant/60 px-4 py-3 font-body text-body-md focus:border-light-secondary focus:ring-2 focus:ring-light-secondary/30 focus:outline-none"
              />
            </label>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-2 pt-2">
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-accent text-light-on-accent px-6 py-3.5 font-label text-label-lg hover:bg-walnut-brown transition-colors duration-150 cursor-pointer whitespace-nowrap"
              >
                <span>Save Enquiry</span>
              </button>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-5 py-3.5 font-label text-label-lg hover:bg-light-primary transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={CAFE_INFO.phoneTel}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-surface-container text-espresso border border-light-outline/40 px-5 py-3.5 font-label text-label-lg hover:bg-light-primary hover:text-light-on-primary transition-colors duration-150 whitespace-nowrap"
              >
                <Phone className="w-4 h-4" aria-hidden="true" />
                <span className="tabular-nums">Call {CAFE_INFO.phoneDisplay}</span>
              </a>
            </div>
          </form>

          {submitted && (
            <div
              role="status"
              className="rounded-md bg-teal-tint border border-light-secondary/30 p-gutter-md text-espresso font-body text-body-md flex flex-col gap-3"
            >
              <div className="flex items-start gap-3">
                <CheckCircle2
                  className="w-5 h-5 text-light-secondary shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  Your enquiry is saved on this device! Tap below to send it straight to MB's Cafe
                  on WhatsApp to confirm table availability.
                </span>
              </div>
              <a
                href={savedWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="self-start inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-5 py-2.5 font-label text-label-md hover:bg-light-primary transition-colors duration-150 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Send Saved Enquiry on WhatsApp</span>
              </a>
            </div>
          )}

          {lastEnquiry && (
            <div className="rounded-md bg-light-surface-container-low border border-light-outline-variant/40 p-gutter-md flex flex-col gap-1.5 text-body-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-label text-label-md text-espresso">
                  Latest Saved Enquiry · {lastEnquiry.customerName}
                </span>
                <div className="flex items-center gap-3">
                  <a
                    href={savedWhatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-sm text-light-secondary hover:underline"
                  >
                    Send on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setLastEnquiry(null);
                      setSubmitted(false);
                      try {
                        localStorage.removeItem(STORAGE_KEY);
                      } catch {
                        // Ignore
                      }
                    }}
                    className="font-label text-label-sm text-light-accent hover:underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
              </div>
              <p className="text-light-on-surface-variant tabular-nums">
                {lastEnquiry.guests} guest{Number(lastEnquiry.guests) === 1 ? '' : 's'} ·{' '}
                {lastEnquiry.date} at {lastEnquiry.time} · Mobile: {lastEnquiry.mobile}
              </p>
              {lastEnquiry.notes && (
                <p className="text-light-on-surface-variant italic">“{lastEnquiry.notes}”</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
