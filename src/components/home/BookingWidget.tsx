'use client'

import { useState, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Loader2, ArrowRight } from 'lucide-react'
import { useRouter } from 'next/navigation'
import {
  format,
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  isSameDay,
  isBefore,
  startOfDay,
  isWeekend,
  getDay,
} from 'date-fns'
import clsx from 'clsx'

export function BookingWidget() {
  const router = useRouter()
  const today = startOfDay(new Date())

  const [currentMonth, setCurrentMonth] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(null)
  const [slots, setSlots] = useState<string[]>([])
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [loadingSlots, setLoadingSlots] = useState(false)
  const [slotsError, setSlotsError] = useState('')

  // Fetch available slots when a date is selected
  useEffect(() => {
    if (!selectedDate) return
    setLoadingSlots(true)
    setSlotsError('')
    setSlots([])
    setSelectedSlot(null)

    const dateStr = format(selectedDate, 'yyyy-MM-dd')
    fetch(`/api/availability?date=${dateStr}`)
      .then((r) => r.json())
      .then((data) => {
        if (data.slots) {
          setSlots(data.slots)
          if (data.slots.length === 0) setSlotsError('No availability on this date.')
        } else {
          setSlotsError(data.error || 'Unable to load availability.')
        }
      })
      .catch(() => setSlotsError('Unable to load availability. Please try again.'))
      .finally(() => setLoadingSlots(false))
  }, [selectedDate])

  // Build calendar grid
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const days = eachDayOfInterval({ start: monthStart, end: monthEnd })

  // Pad start of month so Mon = col 1
  const startPadding = (getDay(monthStart) + 6) % 7 // 0=Mon

  const handleDateClick = (day: Date) => {
    if (isBefore(day, today) || isWeekend(day)) return
    setSelectedDate(day)
  }

  const handleBookSlot = () => {
    if (!selectedDate || !selectedSlot) return
    const dateStr = format(selectedDate, 'yyyy-MM-dd')
    router.push(`/book?date=${dateStr}&time=${selectedSlot}`)
  }

  return (
    <div className="bg-white rounded-2xl shadow-card border border-border-subtle p-6">
      <h3 className="font-serif font-bold text-display-sm text-navy mb-1">
        Book a conversation
      </h3>
      <p className="font-sans text-body-sm text-text-secondary mb-5">
        Choose a time that works for you.
      </p>

      {/* Month navigation */}
      <div className="flex items-center justify-between mb-3">
        <button
          onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
          disabled={isBefore(startOfMonth(subMonths(currentMonth, 1)), startOfMonth(today))}
          className="p-1.5 rounded-lg hover:bg-cream disabled:opacity-30 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft size={16} className="text-navy" />
        </button>
        <span className="font-sans font-semibold text-body-sm text-navy">
          {format(currentMonth, 'MMMM yyyy')}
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
      <div
        role="grid"
        aria-label={`Calendar for ${format(currentMonth, 'MMMM yyyy')}`}
        className="mb-4"
      >
        {/* Column headers row */}
        <div role="rowgroup">
          <div role="row" className="grid grid-cols-7 mb-1">
            {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map((d) => (
              <div
                key={d}
                className="text-center font-sans text-body-sm text-text-muted py-1"
                role="columnheader"
                aria-label={d}
              >
                {d}
              </div>
            ))}
          </div>
        </div>

        {/* Day cells — grouped into weeks (rows of 7) */}
        <div role="rowgroup">
          {(() => {
            // Build flat list: padding cells + day cells
            const allCells = [
              ...Array.from({ length: startPadding }, (_, i) => ({ type: 'pad' as const, key: `pad-${i}` })),
              ...days.map((day) => ({ type: 'day' as const, day, key: day.toISOString() })),
            ]
            // Split into rows of 7
            const rows: typeof allCells[] = []
            for (let i = 0; i < allCells.length; i += 7) rows.push(allCells.slice(i, i + 7))
            return rows.map((row, ri) => (
              <div key={ri} role="row" className="grid grid-cols-7 gap-y-1">
                {row.map((cell) => {
                  if (cell.type === 'pad') return <div key={cell.key} role="gridcell" aria-hidden="true" />
                  const { day } = cell
                  const isPast = isBefore(day, today)
                  const isWknd = isWeekend(day)
                  const isDisabled = isPast || isWknd
                  const isSelected = selectedDate ? isSameDay(day, selectedDate) : false
                  const isToday = isSameDay(day, today)
                  return (
                    <div key={cell.key} role="gridcell">
                      <button
                        onClick={() => handleDateClick(day)}
                        disabled={isDisabled}
                        aria-label={format(day, 'EEEE d MMMM yyyy')}
                        aria-pressed={isSelected}
                        aria-disabled={isDisabled}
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
            ))
          })()}
        </div>
      </div>

      {/* Time slots */}
      {selectedDate && (
        <div className="border-t border-border-subtle pt-4">
          <p className="font-sans font-semibold text-body-sm text-navy mb-3">
            {format(selectedDate, 'EEEE, d MMMM')} — London (BST)
          </p>

          {loadingSlots && (
            <div className="flex items-center gap-2 text-text-secondary py-2">
              <Loader2 size={15} className="animate-spin text-teal" aria-hidden="true" />
              <span className="font-sans text-body-sm">Loading availability...</span>
            </div>
          )}

          {slotsError && !loadingSlots && (
            <p className="font-sans text-body-sm text-text-secondary py-2">{slotsError}</p>
          )}

          {!loadingSlots && slots.length > 0 && (
            <>
              <div
                className="grid grid-cols-3 gap-2 mb-4 max-h-36 overflow-y-auto"
                role="listbox"
                aria-label="Available time slots"
              >
                {slots.map((slot) => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    role="option"
                    aria-selected={selectedSlot === slot}
                    className={clsx(
                      'py-2 px-1 rounded-lg font-sans text-body-sm font-medium border transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal focus-visible:ring-offset-1',
                      selectedSlot === slot
                        ? 'bg-teal text-white border-teal'
                        : 'bg-white text-navy border-border-subtle hover:border-teal/50 hover:bg-teal-lighter'
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>

              {selectedSlot && (
                <button
                  onClick={handleBookSlot}
                  className="btn-primary w-full justify-center"
                >
                  Book {selectedSlot} (15 min) on {format(selectedDate, 'd MMM')}
                  <ArrowRight size={15} aria-hidden="true" />
                </button>
              )}
            </>
          )}
        </div>
      )}

      <p className="font-sans text-body-sm text-text-muted mt-4 text-center">
        Prefer email?{' '}
        <a
          href="mailto:atif@callingallminds.com"
          className="text-teal hover:text-teal-dark underline underline-offset-2"
        >
          atif@callingallminds.com
        </a>
      </p>
    </div>
  )
}
