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
    if (isBefore(day, today) || isWeekend(day)) return
    setSelectedDate(day)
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
          website: '', // honeypot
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
        <nav aria-label="Booking progress" className="mb-10">
          <ol className="flex items-center gap-0">
            {STEPS.filter(s => s.id !== 'confirm').map((s, i) => {
              const current = s.id === step
              const done = i < stepIndex
              return (
                <li key={s.id} className="flex items-center flex-1 last:flex-none">
                  <div className="flex flex-col items-center gap-1">
                    <div className={clsx(
                      'w-8 h-8 rounded-full flex items-center justify-center font-sans font-semibold text-body-sm border-2 transition-colors',
                      done ? 'bg-teal border-teal text-white' :
                      current ? 'bg-white border-teal text-teal' :
                      'bg-white border-border-subtle text-text-muted'
                    )}>
                      {done ? <CheckCircle2 size={16} /> : i + 1}
                    </div>
                    <span className={clsx(
                      'font-sans text-body-sm hidden sm:block',
                      current ? 'text-teal font-semibold' : done ? 'text-text-secondary' : 'text-text-muted'
                    )}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.filter(s => s.id !== 'confirm').length - 1 && (
                    <div className={clsx('flex-1 h-0.5 mx-2 mb-5', done ? 'bg-teal' : 'bg-border-subtle')} />
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
      )}

      {/* ── STEP 1: Choose date ── */}
      {step === 'date' && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6 md:p-8">
          <h2 className="font-serif font-bold text-display-md text-navy mb-1">Choose a date</h2>
          <p className="font-sans text-body-sm text-text-secondary mb-6">Weekdays only. Select a date to see Atif's availability.</p>

          {/* Month nav */}
          <div className="flex items-center justify-between mb-4">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              disabled={isBefore(startOfMonth(subMonths(currentMonth, 1)), startOfMonth(today))}
              className="p-2 rounded-lg hover:bg-cream disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal transition-colors"
              aria-label="Previous month"
            >
              <ChevronLeft size={18} className="text-navy" />
            </button>
            <span className="font-sans font-semibold text-body-md text-navy">
              {format(currentMonth, 'MMMM yyyy')}
            </span>
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="p-2 rounded-lg hover:bg-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal transition-colors"
              aria-label="Next month"
            >
              <ChevronRight size={18} className="text-navy" />
            </button>
          </div>

          {/* Day headers */}
          <div className="grid grid-cols-7 mb-1">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(d => (
              <div key={d} className="text-center font-sans text-body-sm text-text-muted py-1">{d}</div>
            ))}
          </div>

          {/* Calendar grid */}
          <div className="grid grid-cols-7 gap-y-1 mb-6" role="grid" aria-label={`Calendar for ${format(currentMonth, 'MMMM yyyy')}`}>
            {Array.from({ length: startPadding }).map((_, i) => <div key={`pad-${i}`} role="gridcell" />)}
            {days.map(day => {
              const isPast = isBefore(day, today)
              const isWknd = isWeekend(day)
              const isDisabled = isPast || isWknd
              const isSelected = selectedDate ? isSameDay(day, selectedDate) : false
              const isToday = isSameDay(day, today)
              return (
                <div key={day.toISOString()} role="gridcell">
                  <button
                    onClick={() => handleDateClick(day)}
                    disabled={isDisabled}
                    aria-label={format(day, 'EEEE d MMMM yyyy')}
                    aria-pressed={isSelected}
                    className={clsx(
                      'w-full aspect-square rounded-full text-center font-sans text-body-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1',
                      isSelected && 'bg-teal text-white font-semibold',
                      isToday && !isSelected && 'border-2 border-teal text-teal font-semibold',
                      !isDisabled && !isSelected && !isToday && 'hover:bg-teal-lighter text-navy',
                      isDisabled && 'text-text-muted cursor-not-allowed opacity-40',
                    )}
                  >
                    {format(day, 'd')}
                  </button>
                </div>
              )
            })}
          </div>

          <button
            onClick={() => selectedDate && setStep('slots')}
            disabled={!selectedDate}
            className="btn-primary w-full justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {selectedDate ? `Continue with ${format(selectedDate, 'd MMMM')}` : 'Select a date to continue'}
            <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>
      )}

      {/* ── STEP 2: Choose time slot ── */}
      {step === 'slots' && selectedDate && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6 md:p-8">
          <button onClick={() => setStep('date')} className="flex items-center gap-1.5 text-teal font-sans text-body-sm font-medium mb-6 hover:text-teal-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded">
            <ArrowLeft size={14} /> Back to calendar
          </button>
          <h2 className="font-serif font-bold text-display-md text-navy mb-1">Choose a time</h2>
          <p className="font-sans text-body-sm text-text-secondary mb-6">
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
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-6" role="listbox" aria-label="Available time slots">
                {slots.map(slot => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    role="option"
                    aria-selected={selectedSlot === slot}
                    className={clsx(
                      'py-3 px-2 rounded-xl font-sans text-body-sm font-medium border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1',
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
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6 md:p-8">
          <button onClick={() => setStep('slots')} className="flex items-center gap-1.5 text-teal font-sans text-body-sm font-medium mb-6 hover:text-teal-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded">
            <ArrowLeft size={14} /> Back to time slots
          </button>

          {/* Summary */}
          <div className="bg-teal-lighter rounded-xl p-4 mb-6 flex flex-wrap gap-4">
            <div className="flex items-center gap-2 font-sans text-body-sm text-navy">
              <Calendar size={14} className="text-teal flex-shrink-0" />
              <span>{selectedDate ? format(selectedDate, 'EEEE, d MMMM yyyy') : ''}</span>
            </div>
            <div className="flex items-center gap-2 font-sans text-body-sm text-navy">
              <Clock size={14} className="text-teal flex-shrink-0" />
              <span>{selectedSlot} — {selectedSlot ? (() => {
                const [h, m] = selectedSlot.split(':').map(Number)
                const end = new Date(0, 0, 0, h, m + 15)
                return `${String(end.getHours()).padStart(2,'0')}:${String(end.getMinutes()).padStart(2,'0')}`
              })() : ''} (15 min, London BST)</span>
            </div>
          </div>

          <h2 className="font-serif font-bold text-display-md text-navy mb-6">Your details</h2>

          <div className="space-y-5">
            {/* Name */}
            <div>
              <label htmlFor="name" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <User size={13} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Full name <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="name" type="text" autoComplete="name" required
                value={details.name}
                onChange={e => setDetails(d => ({ ...d, name: e.target.value }))}
                className={clsx('input-field', detailsErrors.name && 'border-red-400 focus:ring-red-400')}
                placeholder="Your full name"
                aria-describedby={detailsErrors.name ? 'name-error' : undefined}
              />
              {detailsErrors.name && <p id="name-error" className="mt-1 font-sans text-body-sm text-red-600">{detailsErrors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label htmlFor="email" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <Mail size={13} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Email address <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <input
                id="email" type="email" autoComplete="email" required
                value={details.email}
                onChange={e => setDetails(d => ({ ...d, email: e.target.value }))}
                className={clsx('input-field', detailsErrors.email && 'border-red-400 focus:ring-red-400')}
                placeholder="you@organisation.com"
                aria-describedby={detailsErrors.email ? 'email-error' : undefined}
              />
              {detailsErrors.email && <p id="email-error" className="mt-1 font-sans text-body-sm text-red-600">{detailsErrors.email}</p>}
            </div>

            {/* Organisation */}
            <div>
              <label htmlFor="organisation" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <Building2 size={13} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Organisation <span className="font-normal text-text-muted">(optional)</span>
              </label>
              <input
                id="organisation" type="text" autoComplete="organization"
                value={details.organisation}
                onChange={e => setDetails(d => ({ ...d, organisation: e.target.value }))}
                className="input-field"
                placeholder="Your organisation or company"
              />
            </div>

            {/* Enquiry type */}
            <div>
              <label htmlFor="enquiryType" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                Type of enquiry <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <select
                id="enquiryType"
                value={details.enquiryType}
                onChange={e => setDetails(d => ({ ...d, enquiryType: e.target.value }))}
                className="input-field"
              >
                {ENQUIRY_TYPES.map(t => (
                  <option key={t.value} value={t.value}>{t.label}</option>
                ))}
              </select>
            </div>

            {/* Message */}
            <div>
              <label htmlFor="message" className="block font-sans font-semibold text-body-sm text-navy mb-1.5">
                <MessageSquare size={13} className="inline mr-1.5 text-teal" aria-hidden="true" />
                Tell us about your enquiry <span className="text-red-500" aria-hidden="true">*</span>
              </label>
              <textarea
                id="message" rows={4} required
                value={details.message}
                onChange={e => setDetails(d => ({ ...d, message: e.target.value }))}
                className={clsx('input-field resize-none', detailsErrors.message && 'border-red-400 focus:ring-red-400')}
                placeholder="Briefly describe what you'd like to discuss…"
                aria-describedby={detailsErrors.message ? 'message-error' : undefined}
              />
              {detailsErrors.message && <p id="message-error" className="mt-1 font-sans text-body-sm text-red-600">{detailsErrors.message}</p>}
            </div>

            {/* Honeypot */}
            <input type="text" name="website" className="hidden" tabIndex={-1} aria-hidden="true" />
          </div>

          {codeError && (
            <div className="mt-4 bg-red-50 border border-red-200 rounded-xl p-4">
              <p className="font-sans text-body-sm text-red-700">{codeError}</p>
            </div>
          )}

          <button
            onClick={handleSendCode}
            disabled={sendingCode}
            className="btn-primary w-full justify-center mt-6 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {sendingCode ? (
              <><Loader2 size={15} className="animate-spin" aria-hidden="true" /> Sending verification code…</>
            ) : (
              <>Send verification code <ArrowRight size={15} aria-hidden="true" /></>
            )}
          </button>
          <p className="font-sans text-body-sm text-text-muted text-center mt-3">
            We'll send a 6-digit code to your email to confirm your booking.
          </p>
        </div>
      )}

      {/* ── STEP 4: Verify email ── */}
      {step === 'verify' && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6 md:p-8">
          <div className="text-center mb-8">
            <div className="w-16 h-16 rounded-full bg-teal-lighter flex items-center justify-center mx-auto mb-4">
              <Mail size={28} className="text-teal" aria-hidden="true" />
            </div>
            <h2 className="font-serif font-bold text-display-md text-navy mb-2">Check your email</h2>
            <p className="font-sans text-body-md text-text-secondary">
              We've sent a 6-digit verification code to<br />
              <strong className="text-navy">{details.email}</strong>
            </p>
          </div>

          <div className="mb-6">
            <label htmlFor="verifyCode" className="block font-sans font-semibold text-body-sm text-navy mb-1.5 text-center">
              Enter your 6-digit code
            </label>
            <input
              id="verifyCode"
              type="text"
              inputMode="numeric"
              pattern="[0-9]{6}"
              maxLength={6}
              value={verifyCode}
              onChange={e => setVerifyCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
              className={clsx(
                'input-field text-center text-display-md font-bold tracking-[0.5em] max-w-xs mx-auto block',
                verifyError && 'border-red-400 focus:ring-red-400'
              )}
              placeholder="000000"
              aria-describedby={verifyError ? 'verify-error' : undefined}
              autoComplete="one-time-code"
            />
            {verifyError && <p id="verify-error" className="mt-2 font-sans text-body-sm text-red-600 text-center">{verifyError}</p>}
          </div>

          {confirmError && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 mb-4">
              <p className="font-sans text-body-sm text-red-700">{confirmError}</p>
            </div>
          )}

          <button
            onClick={handleVerifyAndBook}
            disabled={confirming || verifyCode.length !== 6}
            className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {confirming ? (
              <><Loader2 size={15} className="animate-spin" aria-hidden="true" /> Confirming your booking…</>
            ) : (
              <>Confirm booking <ArrowRight size={15} aria-hidden="true" /></>
            )}
          </button>

          <div className="mt-4 text-center">
            <button
              onClick={() => { setSendingCode(false); setCodeError(''); handleSendCode() }}
              className="font-sans text-body-sm text-teal hover:text-teal-dark underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded"
            >
              Resend code
            </button>
            <span className="mx-2 text-text-muted">·</span>
            <button
              onClick={() => setStep('details')}
              className="font-sans text-body-sm text-teal hover:text-teal-dark underline underline-offset-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal rounded"
            >
              Change details
            </button>
          </div>
        </div>
      )}

      {/* ── STEP 5: Confirmed ── */}
      {step === 'confirm' && confirmData && (
        <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6 md:p-8 text-center">
          <div className="w-20 h-20 rounded-full bg-teal flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} className="text-white" aria-hidden="true" />
          </div>
          <h2 className="font-serif font-bold text-display-lg text-navy mb-3">
            Booking confirmed<span className="text-teal">.</span>
          </h2>
          <p className="font-sans text-body-lg text-text-secondary mb-6 max-w-md mx-auto">
            Your conversation with Atif has been booked. A confirmation email has been sent to{' '}
            <strong className="text-navy">{details.email}</strong>, along with a Google Calendar invite.
          </p>

          {/* Booking summary */}
          <div className="bg-cream rounded-xl p-5 mb-8 text-left max-w-sm mx-auto space-y-3">
            <div className="flex items-center gap-3 font-sans text-body-sm">
              <Calendar size={15} className="text-teal flex-shrink-0" />
              <span className="text-navy font-semibold">{confirmData.date}</span>
            </div>
            <div className="flex items-center gap-3 font-sans text-body-sm">
              <Clock size={15} className="text-teal flex-shrink-0" />
              <span className="text-navy">{confirmData.time} — {(() => {
                const [h, m] = confirmData.time.split(':').map(Number)
                const end = new Date(0, 0, 0, h, m + 15)
                return `${String(end.getHours()).padStart(2,'0')}:${String(end.getMinutes()).padStart(2,'0')}`
              })()} (15 min, London BST)</span>
            </div>
            <div className="flex items-center gap-3 font-sans text-body-sm">
              <User size={15} className="text-teal flex-shrink-0" />
              <span className="text-navy">{details.name}</span>
            </div>
          </div>

          <p className="font-sans text-body-sm text-text-muted mb-6">
            Need to reschedule? Email{' '}
            <a href="mailto:atif@callingallminds.com" className="text-teal hover:text-teal-dark underline underline-offset-2">
              atif@callingallminds.com
            </a>
          </p>

          <a href="/" className="btn-secondary inline-flex">
            Return to homepage
          </a>
        </div>
      )}
    </div>
  )
}
