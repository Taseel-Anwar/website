import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

function LogoMark() {
  return (
    <div className="lt-logo" aria-hidden="true">
      <img className="lt-logo-mark" src="/taseel-brand.jpg" alt="" />
      <span className="lt-logo-text">Taseel Anwar</span>
    </div>
  );
}

function CalendarHeader({ currentMonthLabel, onPrev, onNext, canGoPrev, canGoNext }) {
  return (
    <div className="lt-cal-header">
      <button type="button" className="lt-icon-btn" onClick={onPrev} aria-label="Previous month" disabled={!canGoPrev}>
        ←
      </button>
      <div className="lt-cal-month" aria-live="polite">
        {currentMonthLabel}
      </div>
      <button type="button" className="lt-icon-btn" onClick={onNext} aria-label="Next month" disabled={!canGoNext}>
        →
      </button>
    </div>
  );
}

function getMonthMatrix(year, monthIndex) {
  const first = new Date(Date.UTC(year, monthIndex, 1));
  const last = new Date(Date.UTC(year, monthIndex + 1, 0));
  const startWeekday = first.getUTCDay();
  const daysInMonth = last.getUTCDate();
  const cells = [];
  for (let i = 0; i < 42; i += 1) {
    const dayNum = i - startWeekday + 1;
    if (dayNum < 1 || dayNum > daysInMonth) {
      cells.push({ kind: 'empty', day: null });
    } else {
      const date = new Date(Date.UTC(year, monthIndex, dayNum));
      const iso = date.toISOString().slice(0, 10);
      cells.push({ kind: 'day', day: dayNum, iso });
    }
  }
  return cells;
}

function getPakistanDateParts(date) {
  const parts = new Intl.DateTimeFormat('en', {
    timeZone: 'Asia/Karachi',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(date);
  return Object.fromEntries(parts.filter(part => part.type !== 'literal').map(part => [part.type, Number(part.value)]));
}

function formatMonthLabel(date) {
  return date.toLocaleDateString(undefined, { month: 'long', year: 'numeric', timeZone: 'Asia/Karachi' });
}

function isSameISO(isoA, isoB) {
  return isoA && isoB && isoA === isoB;
}

export default function PremiumLetsTalkSection() {
  const [now] = useState(() => new Date());

  const [monthOffset, setMonthOffset] = useState(0);
  const [selectedISO, setSelectedISO] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');
  const [note, setNote] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [bookingStatus, setBookingStatus] = useState({ type: 'idle', message: '' });

  const timeSlots = useMemo(() => ['10:00', '11:00', '13:00', '14:00', '15:00', '16:00'], []);

  const currentMonthDate = useMemo(() => {
    const today = getPakistanDateParts(now);
    return new Date(Date.UTC(today.year, today.month - 1 + monthOffset, 1, 12));
  }, [monthOffset, now]);

  const year = currentMonthDate.getUTCFullYear();
  const monthIndex = currentMonthDate.getUTCMonth();

  const monthLabel = useMemo(() => formatMonthLabel(currentMonthDate), [currentMonthDate]);
  const cells = useMemo(() => getMonthMatrix(year, monthIndex), [year, monthIndex]);

  const availableSet = useMemo(() => {
    const set = new Set();
    const today = getPakistanDateParts(now);
    const base = new Date(Date.UTC(today.year, today.month - 1, today.day));
    for (let i = 1; i <= 28; i += 1) {
      const d = new Date(base);
      d.setUTCDate(base.getUTCDate() + i);
      const weekday = d.getUTCDay();
      const isBusinessDay = weekday >= 1 && weekday <= 5;
      if (isBusinessDay) set.add(d.toISOString().slice(0, 10));
    }
    return set;
  }, [now]);

  const firstAvailableISOInView = useMemo(() => {
    for (const c of cells) {
      if (c.kind === 'day' && c.iso && availableSet.has(c.iso)) return c.iso;
    }
    return '';
  }, [cells, availableSet]);

  const activeISO = availableSet.has(selectedISO) ? selectedISO : firstAvailableISOInView;
  const hasActive = !!activeISO;
  const lastAvailableISO = useMemo(() => [...availableSet].sort().at(-1) || '', [availableSet]);
  const lastAvailableDate = lastAvailableISO ? new Date(`${lastAvailableISO}T12:00:00Z`) : null;
  const maxMonthOffset = lastAvailableDate
    ? (lastAvailableDate.getUTCFullYear() - currentMonthDate.getUTCFullYear()) * 12
      + lastAvailableDate.getUTCMonth() - currentMonthDate.getUTCMonth()
    : 0;

  const selectedLabel = useMemo(() => {
    if (!hasActive) return '';
    const d = new Date(`${activeISO}T12:00:00Z`);
    return d.toLocaleDateString(undefined, {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
      timeZone: 'Asia/Karachi'
    });
  }, [activeISO, hasActive]);

  const handlePickDate = (iso) => {
    if (!availableSet.has(iso)) return;
    setSelectedISO(iso);
    setSelectedTime('');
    setBookingStatus({ type: 'idle', message: '' });
  };

  const handleSelectTime = (t) => {
    setSelectedTime(t);
    setBookingStatus({ type: 'idle', message: '' });
  };

  const moveMonth = (offset) => {
    setMonthOffset(offset);
    setSelectedISO('');
    setSelectedTime('');
    setBookingStatus({ type: 'idle', message: '' });
  };

  const canSend = hasActive && selectedTime && guestName.trim() && guestEmail.trim();

  const handleConfirm = async (event) => {
    event.preventDefault();
    if (!canSend || isSending) return;

    setIsSending(true);
    setBookingStatus({ type: 'idle', message: '' });
    try {
      const response = await fetch('/api/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: guestName.trim(),
          email: guestEmail.trim(),
          date: activeISO,
          time: selectedTime,
          note: note.trim()
        })
      });
      let result;
      try {
        result = await response.json();
      } catch {
        throw new Error('The booking service returned an invalid response. Please try again or email taseel.work@gmail.com.');
      }
      if (!response.ok) {
        throw new Error(result.error || 'Could not send your request. Please try again.');
      }
      setBookingStatus({
        type: 'success',
        message: 'Your request was emailed to Taseel. Your time is confirmed once Taseel replies.'
      });
    } catch (error) {
      setBookingStatus({
        type: 'error',
        message: error instanceof Error ? error.message : 'Could not send your request. Please try again.'
      });
    } finally {
      setIsSending(false);
    }
  };

  const weekdayLabels = useMemo(() => {
    const labels = [];
    const base = new Date(Date.UTC(year, monthIndex, 1));
    base.setUTCDate(base.getUTCDate() - base.getUTCDay());
    for (let i = 0; i < 7; i += 1) {
      const d = new Date(base);
      d.setUTCDate(base.getUTCDate() + i);
      labels.push(d.toLocaleDateString(undefined, { weekday: 'short', timeZone: 'UTC' }));
    }
    return labels;
  }, [year, monthIndex]);

  return (
    <section className="lt-section" aria-label="Let's Talk booking">
      <div className="container lt-container">
        <div className="lt-shell">
          <div className="lt-left" role="region" aria-label="Booking information">
            <div className="lt-brand-card">
              <LogoMark />
            </div>

            <div className="lt-copy-card">
              <div className="lt-eyebrow">Let&apos;s Talk</div>
              <h2 className="lt-head">Discovery Call with Taseel</h2>

              <div className="lt-duration" aria-label="Meeting duration">
                <span aria-hidden="true">◔</span>
                <span>30 min</span>
              </div>

              <p className="lt-desc">
                This is a focused introduction to your project, your challenges, and the right path forward. We&apos;ll
                outline the best solution with clarity before anything gets built.
              </p>

              <ul className="lt-benefits" aria-label="What you get">
                <li>Project discovery</li>
                <li>Technical consultation</li>
                <li>Budget and timeline guidance</li>
                <li>Recommended next steps</li>
              </ul>

              <div className="lt-left-actions">
                <Link to="/services" className="btn-ghost lt-ghost-cta">
                  Explore services
                </Link>
              </div>
            </div>
          </div>

          <div className="lt-right" role="region" aria-label="Scheduling">
            <div className="lt-card">
              <div className="lt-top-row">
                <h3 className="lt-right-title">Select a Date &amp; Time</h3>
              </div>

              <CalendarHeader
                currentMonthLabel={monthLabel}
                onPrev={() => moveMonth(monthOffset - 1)}
                onNext={() => moveMonth(monthOffset + 1)}
                canGoPrev={monthOffset > 0}
                canGoNext={monthOffset < maxMonthOffset}
              />

              <div className="lt-weekdays" aria-hidden="true">
                {weekdayLabels.map((w, idx) => (
                  <div key={`${w}-${idx}`} className="lt-weekday">
                    {w}
                  </div>
                ))}
              </div>

              <div className="lt-cal" role="grid" aria-label="Calendar">
                {cells.map((c, idx) => {
                  if (c.kind === 'empty') {
                    return <button key={`e-${idx}`} type="button" className="lt-day lt-day-empty" tabIndex={-1} aria-hidden="true" />;
                  }

                  const available = availableSet.has(c.iso);
                  const active = isSameISO(c.iso, activeISO);

                  return (
                    <button
                      key={c.iso}
                      type="button"
                      className={`lt-day${available ? ' lt-day-available' : ''}${active ? ' lt-day-active' : ''}`}
                      disabled={!available}
                      onClick={() => handlePickDate(c.iso)}
                      aria-pressed={active}
                      aria-label={available ? `Suggested: ${c.iso}` : `Not suggested: ${c.iso}`}
                    >
                      {c.day}
                    </button>
                  );
                })}
              </div>

              <div className="lt-timezone">Times shown in Pakistan Standard Time (PKT)</div>

              {hasActive ? (
                <div className="lt-appointment" aria-live="polite">
                  <div className="lt-appointment-meta">
                    <span className="lt-appointment-date">{selectedLabel}</span>
                  </div>

                  <div className="lt-time-grid" role="list" aria-label="Suggested times">
                    {timeSlots.map((t) => {
                      const active = t === selectedTime;
                      return (
                        <button
                          key={t}
                          type="button"
                          className={`lt-time${active ? ' lt-time-active' : ''}`}
                          onClick={() => handleSelectTime(t)}
                          aria-pressed={active}
                        >
                          {t}
                        </button>
                      );
                    })}
                  </div>

                  <form className="lt-booking-form" onSubmit={handleConfirm}>
                    <label>
                      Your name
                      <input
                        type="text"
                        name="name"
                        autoComplete="name"
                        maxLength={100}
                        value={guestName}
                        onChange={(event) => setGuestName(event.target.value)}
                        required
                      />
                    </label>
                    <label>
                      Email address
                      <input
                        type="email"
                        name="email"
                        autoComplete="email"
                        maxLength={254}
                        value={guestEmail}
                        onChange={(event) => setGuestEmail(event.target.value)}
                        required
                      />
                    </label>
                    <label>
                      What would you like to discuss? <span>(optional)</span>
                      <textarea
                        name="note"
                        rows={3}
                        maxLength={1000}
                        value={note}
                        onChange={(event) => setNote(event.target.value)}
                      />
                    </label>
                    <button
                      type="submit"
                      className={`btn-primary lt-confirm${canSend && !isSending && bookingStatus.type !== 'success' ? '' : ' is-disabled'}`}
                      disabled={!canSend || isSending || bookingStatus.type === 'success'}
                    >
                      {isSending ? 'Sending request…' : bookingStatus.type === 'success' ? 'Request sent' : 'Request a call →'}
                    </button>
                    {bookingStatus.message && (
                      <p className={`lt-booking-status lt-booking-status-${bookingStatus.type}`} role={bookingStatus.type === 'error' ? 'alert' : 'status'}>
                        {bookingStatus.message}
                      </p>
                    )}
                    <p className="lt-privacy">
                      Your details will be emailed to Taseel to arrange this 30-minute call. The time is confirmed when Taseel replies.
                    </p>
                  </form>
                </div>
              ) : (
                <div className="lt-appointment">
                  <p className="lt-privacy">No suggested dates this month. Try another month.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


