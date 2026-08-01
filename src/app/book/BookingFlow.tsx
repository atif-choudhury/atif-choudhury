'use client'

import { useState, useEffect } from 'react'
import {
  format, addMonths, subMonths, startOfMonth, endOfMonth,
  eachDayOfInterval, isSameDay, isBefore, startOfDay, isWeekend, getDay,
} from 'date-fns'
import { ChevronLeft, ChevronRight, Loader2, CheckCircle2, Calendar, Clock, User, Mail, Building2, MessageSquare, ArrowRight, ArrowLeft } from 'lucide-react'
import clsx from 'clsx'

type Step = 'date' | 'slots' | 'details' | 'verify' | 'confirm'

interface BookingDetails {
  name: string
  email: string
  organisation: string
  enquiryType: string
  message: string
}

const ENQUIRY_TYPES = [
  { value: 'speaking', label: 'Speaking / Event' },
  { value: 'advisory', label: 'Advisory Support' },
  { value: 'media', label: 'Media Enquiry' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'other', label: 'General Enquiry' },
]

const STEPS: { id: Step; label: string }[] = [
  { id: 'date', label: 'Choose date' },
  { id: 'slots', label: 'Choose time' },
  { id: 'details', label: 'Your details' },
  { id: 'verify', label: 'Verify email' },
  { id: 'confirm', label: 'Confirmed' },
]

export function BookingFlow() {
  const today = startOfDay(new Date())

  // State
  const [step, setStep] = useState<Step>('date')
  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [slots, setSlots] = useState<string[]>([])
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [slotsError, setSlotsError] = useState('')
  // Map of dateStr -> boolean (true = has availability)
  const [monthAvailability, setMonthAvailability] = useState<Record<string, boolean>>({})
  const [loadingMonth, setLoadingMonth] = useState(false)
  const [details, setDetails] = useState<BookingDetails>({
    name: '', email: '', organisation: '', enquiryType: 'speaking', message: '',
  })
  const [detailsErrors, setDetailsErrors] = useState<Partial<BookingDetails>>({})
  const [sendingCode, setSendingCode] = useState(false)
  const [codeError, setCodeError] = useState('')
  const [verifyCode, setVerifyCode] = useState('')
  const [verifyError, setVerifyError] = useState('')
  const [bookingToken, setBookingToken] = useState('')
  const [confirming, setConfirming] = useState(false)
  const [confirmError, setConfirmError] = useState('')
  const [confirmData, setConfirmData] = useState<{ date: string; time: string } | null>(null)

  // Prefetch availability for all weekdays in the current month
  useEffect(() => {
    const monthStart = startOfMonth(currentMonth)
    const monthEnd = endOfMonth(currentMonth)
    const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
    const weekdays = days.filter(d => !isWeekend(d) && !isBefore(d, today))
    if (weekdays.length === 0) return

    setLoadingMonth(true)
    const newAvail: Record<string, boolean> = {}

    Promise.all(
      weekdays.map(day => {
        const dateStr = format(day, 'yyyy-MM-dd')
        return fetch(`/api/availability?date=${dateStr}`)
          .then(r => r.json())
          .then(data => {
            newAvail[dateStr] = Array.isArray(data.slots) && data.slots.length > 0
          })
          .catch(() => { newAvail[dateStr] = false })
      })
    ).then(() => {
      setMonthAvailability(prev => ({ ...prev, ...newAvail }))
      setLoadingMonth(false)
    })
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentMonth])

  // Fetch slots when date selected
  useEffect(() => {
    if (!selectedDate) return
    setLoadingSlots(true)
    setSlotsError('')
    setSlots([])
    setSelectedSlot(null)
    const dateStr = format(selectedDate, 'yyyy-MM-dd')
    fetch(`/api/availability?date=${dateStr}`)
      .then(r => r.json())
      .then(data => {
        if (data.slots) {
          setSlots(data.slots)
          if (data.slots.length === 0) setSlotsError('No availability on this date. Please choose another.')
        } else {
          setSlotsError(data.error || 'Unable to load availability.')
        }
      })
      .catch(() => setSlotsError('Unable to load availability. Please try again.'))
      .finally(() => setLoadingSlots(false))
  }, [selectedDate])

  // Calendar helpers
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })
  const startPadding = (getDay(monthStart) + 6) % 7

  const handleDateClick = (day: Date) => {
    const dateStr = format(day, 'yyyy-MM-dd')
    const isPast = isBefore(day, today)
    const isWknd = isWeekend(day)
    const hasSlots = monthAvailability[dateStr] !== false // allow click if not yet loaded
    if (isPast || isWknd || (!loadingMonth && !hasSlots)) return
    setSelectedDate(day)
    setStep('slots')
  }

  const validateDetails = (): boolean => {
    const errs: Partial<BookingDetails> = {}
    if (!details.name.trim() || details.name.trim().length < 2) errs.name = 'Please enter your full name'
    if (!details.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email)) errs.email = 'Please enter a valid email address'
    if (!details.message.trim() || details.message.trim().length < 10) errs.message = 'Please tell us a little about your enquiry (min 10 characters)'
    setDetailsErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSendCode = async () => {
    if (!validateDetails()) return
    setSendingCode(true)
    setCodeError('')
    try {
      const res = await fetch('/api/verify-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: details.email, name: details.name }),
      })
      const data = await res.json()
      if (data.success) {
        setBookingToken(data.bookingToken)
        setStep('verify')
      } else {
        setCodeError(data.error || 'Failed to send verification code. Please try again.')
      }
    } catch {
      setCodeError('Network error. Please check your connection and try again.')
    } finally {
      setSendingCode(false)
    }
  }

  const handleVerifyAndBook = async () => {
    if (!verifyCode || verifyCode.length !== 6) {
      setVerifyError('Please enter the 6-digit code sent to your email.')
      return
    }
    setConfirming(true)
    setVerifyError('')
    setConfirmError('')
    try {
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...details,
          date: format(selectedDate!, 'yyyy-MM-dd'),
          time: selectedSlot!,
          verifyCode,
          bookingToken,
          website: '',
        }),
      })
      const data = await res.json()
      if (data.success) {
        setConfirmData({
          date: format(selectedDate!, 'EEEE, d MMMM yyyy'),
          time: selectedSlot!,
        })
        setStep('confirm')
      } else if (data.error === 'Invalid verification code') {
        setVerifyError('Incorrect code. Please check your email and try again.')
      } else {
        setConfirmError(data.error || 'Booking failed. Please try again or email atif@callingallminds.com.')
      }
    } catch {
      setConfirmError('Network error. Please check your connection and try again.')
    } finally {
      setConfirming(false)
    }
  }

  const stepIndex = STEPS.findIndex(s => s.id === step)

  return (
    <div>
      {/* Progress indicator */}
      {step !== 'confirm' && (
        <nav aria-label="Booking progress" className="mb-8">
          <ol className="flex items-center gap-0">
            {STEPS.filter(s => s.id !== 'confirm').map((s, i) => {
              const current = s.id === step
              const done = i < stepIndex
              return (
                <li key={s.id} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-1">
                    <div className={clsx(
                      'w-7 h-7 rounded-full flex items-center justify-center font-sans font-semibold text-xs border-2 transition-colors',
                      done ? 'bg-teal border-teal text-white' :
                      current ? 'bg-white border-teal text-teal' :
                      'bg-white border-border-subtle text-text-muted'
                    )}>
                      {done ? <CheckCircle2 size={14} /> : i + 1}
                    </div>
                    <span className={clsx(
                      'font-sans text-xs hidden sm:block',
                      current ? 'text-teal font-semibold' : done ? 'text-text-secondary' : 'text-text-muted'
                    )}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.filter(s => s.id !== 'confirm').length - 1 && (
                    <div className={clsx('flex-1 h-0.5 mx-1.5 mb-4', done ? 'bg-teal' : 'bg-border-subtle')} />
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
      )}

      {/* ── STEP 1: Choose date ── */}
      {step === 'date' && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-4 md:p-6">
          <h2 className="font-serif font-bold text-display-sm text-navy mb-0.5">Choose a date</h2>
          <p className="font-sans text-body-sm text-text-secondary mb-4">Weekdays only. Greyed dates have no availability.</p>

          {/* Month nav */}
          <div className="flex items-center justify-between mb-3">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              disabled={isBefore(startOfMonth(subMonths(currentMonth, 1)), startOfMonth(today))}
              className="p-1.5 rounded-lg hover:bg-cream disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft size={16} className="text-navy" />
            </button>
            <span className="font-sans font-semibold text-body-sm text-navy flex items-center gap-2">
              {format(currentMonth, 'MMMM yyyy')}
              {loadingMonth && <Loader2 size={12} className="animate-spin text-teal" />}
            </span>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-1.5 rounded-lg hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal transition-colors"
              aria-label="Next month"
            >
              <ChevronRight size={16} className="text-navy" />
            </button>
          </div>

          {/* Calendar grid — correct ARIA: grid > rowgroup > row > gridcell */}
          <div role="grid" aria-label={`Calendar for ${format(currentMonth, 'MMMM yyyy')}`}>
            <div role="rowgroup">
              <div role="row" className="grid grid-cols-7 mb-0.5">
                {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => (
                  <div key={d} role="columnheader" aria-label={d} className="text-center font-sans text-xs text-text-muted py-1">{d}</div>
                ))}
              </div>
            </div>
            <div role="rowgroup">
              {(() => {
                const allCells = [
                  ...Array.from({ length: startPadding }, (_, i) => ({ type: 'pad' as const, key: `pad-${i}` })),
                  ...days.map((day) => ({ type: 'day' as const, day, key: day.toISOString() })),
                ]
                const calRows: typeof allCells[] = []
                for (let i = 0; i < allCells.length; i += 7) calRows.push(allCells.slice(i, i + 7))
                return calRows.map((row, ri) => (
                  <div key={ri} role="row" className="grid grid-cols-7">
                    {row.map((cell) => {
                      if (cell.type === 'pad') return <div key={cell.key} role="gridcell" aria-hidden="true" className="p-px" />
                      const { day } = cell
                      const isPast = isBefore(day, today)
                      const isWknd = isWeekend(day)
                      const dateStr = format(day, 'yyyy-MM-dd')
                      const hasSlots = monthAvailability[dateStr]
                      const fullyBooked = !loadingMonth && !isWknd && !isPast && hasSlots === false
                      const isDisabled = isPast || isWknd || fullyBooked
                      const isSelected = selectedDate ? isSameDay(day, selectedDate) : false
                      const isToday = isSameDay(day, today)
                      return (
                        <div key={cell.key} role="gridcell" className="p-px">
                          <button
                            onClick={() => handleDateClick(day)}
                            disabled={isDisabled}
                            aria-label={`${format(day, 'EEEE d MMMM yyyy')}${fullyBooked ? ' — fully booked' : ''}`}
                            aria-pressed={isSelected}
                            className={clsx(
                              'w-full h-8 rounded-md text-center font-sans text-sm transition-colors duration-150 flex items-center justify-center',
                              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1',
                              isSelected && 'bg-teal text-white font-semibold',
                              isToday && !isSelected && 'border-2 border-teal text-teal font-semibold',
                              !isDisabled && !isSelected && !isToday && 'hover:bg-teal-lighter text-navy cursor-pointer',
                              isDisabled && 'text-text-muted cursor-not-allowed opacity-30',
                            )}
                          >
                            {format(day, 'd')}
                          </button>
                        </div>
                      )
                    })}
                  </div>
                ))
              })()}
            </div>
          </div>

          <p className="font-sans text-xs text-text-muted mt-3 text-center">
            Select a weekday to see available times
          </p>
        </div>
      )}

      {/* ── STEP 2: Choose time slot ── */}
      {step === 'slots' && selectedDate && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-4 md:p-6">
          <button onClick={() => setStep('date')} className="flex items-center gap-1.5 text-teal font-sans text-body-sm font-medium mb-4 hover:text-teal-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded">
            <ArrowLeft size={14} /> Back to calendar
          </button>
          <h2 className="font-serif font-bold text-display-sm text-navy mb-1">Choose a time</h2>
          <p className="font-sans text-body-sm text-text-secondary mb-4">
            <span className="font-semibold text-navy">{format(selectedDate, 'EEEE, d MMMM yyyy')}</span> — London (BST)
          </p>

          {loadingSlots && (
            <div className="flex items-center gap-2 text-text-secondary py-4">
              <Loader2 size={16} className="animate-spin text-teal" />
              <span className="font-sans text-body-sm">Loading availability…</span>
            </div>
          )}
          {slotsError && !loadingSlots && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
              <p className="font-sans text-body-sm text-red-700">{slotsError}</p>
            </div>
          )}
          {!loadingSlots && slots.length > 0 && (
            <>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-4" role="listbox" aria-label="Available time slots">
                {slots.map(slot => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    role="option"
                    aria-selected={selectedSlot === slot}
                    className={clsx(
                      'py-2.5 px-2 rounded-xl font-sans text-body-sm font-medium border transition-colors duration-150',
                      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1',
                      selectedSlot === slot
                        ? 'bg-teal text-white border-teal'
                        : 'bg-white text-navy border-border-subtle hover:border-teal/50 hover:bg-teal-lighter'
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
              <button
                onClick={() => selectedSlot && setStep('details')}
                disabled={!selectedSlot}
                className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {selectedSlot ? `Continue with ${selectedSlot}` : 'Select a time to continue'}
                <ArrowRight size={15} aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}

      {/* ── STEP 3: Your details ── */}
      {step === 'details' && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-4 md:p-6">
          <button onClick={() => setStep('slots')} className="flex items-center gap-1.5 text-teal font-sans text-body-sm font-medium mb-4 hover:text-teal-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded">
            <ArrowLeft size={14} /> Back to time slots
          </button>

          {/* Summary */}
          <div className="bg-teal-lighter rounded-xl p-3 mb-5 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 font-sans text-body-sm text-navy">
              <Calendar size={13} className="text-teal flex-shrink-0" />
              <span>{selectedDate ? format(selectedDate, 'EEEE, d MMMM yyyy') : ''}</span>
            </div>
            <div className="flex items-center gap-2 font-sans text-body-sm text-navy">
              <Clock size={13} className="text-teal flex-shrink-0" />
              <span>{selectedSlot} — {selectedSlot ? (() => {
                const [h, m] = selectedSlot.split(':').map(Number)
                const end = new Date(0, 0, 0, h, m + 15)
                return `${String(end.getHours()).padStart(2,'0')}:${String(end.getMinutes()).padStart(2,'0')}`
              })() : ''} (15 min)</span>
            </div>
          </div>

          <h2 className="font-serif font-bold text-display-sm text-navy mb-4">Your details</h2>

          <div className="space-y-4">
            <div>
              <label htmlFor="name" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <User size={12} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Full name <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input id="name" type="text" autoComplete="name" required value={details.name}
                onChange={e => setDetails(d => ({ ...d, name: e.target.value }))}
                className={clsx('input-field', detailsErrors.name && 'border-red-400 focus:ring-red-400')}
                placeholder="Your full name" aria-describedby={detailsErrors.name ? 'name-error' : undefined} />
              {detailsErrors.name && <p id="name-error" className="mt-1 font-sans text-body-sm text-red-600">{detailsErrors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <Mail size={12} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Email address <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input id="email" type="email" autoComplete="email" required value={details.email}
                onChange={e => setDetails(d => ({ ...d, email: e.target.value }))}
                className={clsx('input-field', detailsErrors.email && 'border-red-400 focus:ring-red-400')}
                placeholder="you@organisation.com" aria-describedby={detailsErrors.email ? 'email-error' : undefined} />
              {detailsErrors.email && <p id="email-error" className="mt-1 font-sans text-body-sm text-red-600">{detailsErrors.email}</p>}
            </div>
            <div>
              <label htmlFor="organisation" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <Building2 size={12} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Organisation <span className="font-normal text-text-muted">(optional)</span>
              </label>
              <input id="organisation" type="text" autoComplete="organization" value={details.organisation}
                onChange={e => setDetails(d => ({ ...d, organisation: e.target.value }))}
                className="input-field" placeholder="Your organisation or company" />
            </div>
            <div>
              <label htmlFor="enquiryType" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                Type of enquiry <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <select id="enquiryType" value={details.enquiryType}
                onChange={e => setDetails(d => ({ ...d, enquiryType: e.target.value }))}
                className="input-field">
                {ENQUIRY_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="message" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <MessageSquare size={12} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Tell us about your enquiry <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <textarea id="message" rows={3} required value={details.message}
                onChange={e => setDetails(d => ({ ...d, message: e.target.value }))}
                className={clsx('input-field resize-none', detailsErrors.message && 'border-red-400 focus:ring-red-400')}
                placeholder="Briefly describe what you'd like to discuss…"
                aria-describedby={detailsErrors.message ? 'message-error' : undefined} />
              {detailsErrors.message && <p id="message-error" className="mt-1 font-sans text-body-sm text-red-600">{detailsErrors.message}</p>}
            </div>
            <input type="text" name="website" className="hidden" tabIndex={-1} aria-hidden="true" />
          </div>

          {codeError && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-3">
              <p className="font-sans text-body-sm text-red-700">{codeError}</p>
            </div>
          )}

          <button onClick={handleSendCode} disabled={sendingCode}
            className="btn-primary w-full justify-center mt-5 disabled:opacity-60 disabled:cursor-not-allowed">
            {sendingCode ? (
              <><Loader2 size={15} className="animate-spin" aria-hidden="true" /> Sending verification code…</>
            ) : (
              <>Send verification code <ArrowRight size={15} aria-hidden="true" /></>
            )}
          </button>
          <p className="font-sans text-body-sm text-text-muted text-center mt-2">
            We&apos;ll send a 6-digit code to your email to confirm your booking.
          </p>
        </div>
      )}

      {/* ── STEP 4: Verify email ── */}
      {step === 'verify' && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-4 md:p-6">
          <div className="text-center mb-6">
            <div className="w-14 h-14 rounded-full bg-teal-lighter flex items-center justify-center mx-auto mb-3">
              <Mail size={24} className="text-teal" aria-hidden="true" />
            </div>
            <h2 className="font-serif font-bold text-display-sm text-navy mb-2">Check your email</h2>
            <p className="font-sans text-body-md text-text-secondary">
              We&apos;ve sent a 6-digit code to<br />
              <strong className="text-navy">{details.email}</strong>
            </p>
          </div>

          <div className="mb-5">
            <label htmlFor="verifyCode" className="block font-sans font-semibold text-body-sm text-navy mb-1.5 text-center">
              Enter your 6-digit code
            </label>
            <input id="verifyCode" type="text" inputMode="numeric" pattern="[0-9]{6}" maxLength={6}
              value={verifyCode} onChange={e => setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className={clsx('input-field text-center text-2xl font-bold tracking-[0.5em] max-w-xs mx-auto block',
                verifyError && 'border-red-400 focus:ring-red-400')}
              placeholder="000000" aria-describedby={verifyError ? 'verify-error' : undefined}
              autoComplete="one-time-code" />
            {verifyError && <p id="verify-error" className="mt-2 font-sans text-body-sm text-red-600 text-center">{verifyError}</p>}
          </div>

          {confirmError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-3 mb-4">
              <p className="font-sans text-body-sm text-red-700">{confirmError}</p>
            </div>
          )}

          <button onClick={handleVerifyAndBook} disabled={confirming || verifyCode.length !== 6}
            className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
            {confirming ? (
              <><Loader2 size={15} className="animate-spin" aria-hidden="true" /> Confirming your booking…</>
            ) : (
              <>Confirm booking <ArrowRight size={15} aria-hidden="true" /></>
            )}
          </button>

          <div className="mt-3 text-center">
            <button onClick={handleSendCode}
              className="font-sans text-body-sm text-teal hover:text-teal-dark underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded">
              Resend code
            </button>
            <span className="mx-2 text-text-muted">·</span>
            <button onClick={() => setStep('details')}
              className="font-sans text-body-sm text-teal hover:text-teal-dark underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded">
              Change details
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 5: Confirmed ── */}
      {step === 'confirm' && confirmData && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-teal flex items-center justify-center mx-auto mb-5">
            <CheckCircle2 size={32} className="text-white" aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold text-display-md text-navy mb-3">
            Booking confirmed<span className="text-teal">.</span>
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-5 max-w-md mx-auto">
            A confirmation email has been sent to{' '}
            <strong className="text-navy">{details.email}</strong>, along with a Google Calendar invite.
          </p>

          <div className="bg-cream rounded-xl p-4 mb-6 text-left max-w-sm mx-auto space-y-2.5">
            <div className="flex items-center gap-3 font-sans text-body-sm">
              <Calendar size={14} className="text-teal flex-shrink-0" />
              <span className="text-navy font-semibold">{confirmData.date}</span>
            </div>
            <div className="flex items-center gap-3 font-sans text-body-sm">
              <Clock size={14} className="text-teal flex-shrink-0" />
              <span className="text-navy">{confirmData.time} — {(() => {
                const [h, m] = confirmData.time.split(':').map(Number)
                const end = new Date(0, 0, 0, h, m + 15)
                return `${String(end.getHours()).padStart(2,'0')}:${String(end.getMinutes()).padStart(2,'0')}`
              })()} (15 min, London BST)</span>
            </div>
            <div className="flex items-center gap-3 font-sans text-body-sm">
              <User size={14} className="text-teal flex-shrink-0" />
              <span className="text-navy">{details.name}</span>
            </div>
          </div>

          <p className="font-sans text-body-sm text-text-muted mb-5">
            Need to reschedule? Email{' '}
            <a href="mailto:atif@callingallminds.com" className="text-teal hover:text-teal-dark underline underline-offset-2">
              atif@callingallminds.com
            </a>
          </p>

          <a href="/" className="btn-secondary inline-flex">Return to homepage</a>
        </div>
      )}
    </div>
  )
}
