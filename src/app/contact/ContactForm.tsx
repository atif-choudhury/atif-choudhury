'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import clsx from 'clsx'

const schema = z.object({
  name: z.string().min(2, 'Please enter your full name').max(100),
  email: z.string().email('Please enter a valid email address').max(254),
  organisation: z.string().max(200).optional(),
  enquiryType: z.enum(['speaking', 'advisory', 'media', 'partnership', 'other']),
  eventDate: z.string().optional(),
  eventLocation: z.string().max(200).optional(),
  audienceSize: z.string().max(100).optional(),
  message: z.string().min(10, 'Please provide a bit more detail (at least 10 characters)').max(2000),
  preferredTime: z.string().optional(),
  website: z.string().max(0).optional(), // Honeypot
})

type FormData = z.infer<typeof schema>

const enquiryTypes = [
  { value: 'speaking', label: 'Speaking / Event' },
  { value: 'advisory', label: 'Advisory support' },
  { value: 'media', label: 'Media enquiry' },
  { value: 'partnership', label: 'Partnership' },
  { value: 'other', label: 'General enquiry' },
]

const audienceSizes = [
  'Under 50', '50–150', '150–500', '500–1,000', '1,000+', 'Not applicable',
]

export function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  })

  const enquiryType = watch('enquiryType')
  const showEventFields = enquiryType === 'speaking'

  const onSubmit = async (data: FormData) => {
    setStatus('submitting')
    setErrorMessage('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = await res.json()
      if (res.ok && json.success) {
        setStatus('success')
      } else {
        setStatus('error')
        setErrorMessage(json.error || 'Something went wrong. Please try again.')
      }
    } catch {
      setStatus('error')
      setErrorMessage('Network error. Please check your connection and try again.')
    }
  }

  if (status === 'success') {
    return (
      <div
        className="bg-teal-lighter border border-teal/30 rounded-2xl p-8 text-center"
        role="alert"
        aria-live="polite"
      >
        <CheckCircle2 size={40} className="text-teal mx-auto mb-4" aria-hidden="true" />
        <h2 className="font-serif font-bold text-display-sm text-navy mb-2">
          Message sent — thank you.
        </h2>
        <p className="font-sans text-body-md text-text-secondary">
          Atif&apos;s team will be in touch within two working days. You should also receive a copy
          of your message by email.
        </p>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label="Contact and booking enquiry form"
      className="space-y-6"
    >
      {/* Honeypot — hidden from real users */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Leave this blank</label>
        <input id="website" type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="name" className="form-label">
            Full name <span aria-label="required" className="text-red-700">*</span>
          </label>
          <input
            id="name"
            type="text"
            autoComplete="name"
            className={clsx('form-input', errors.name && 'border-red-500 focus:border-red-500')}
            aria-required="true"
            aria-describedby={errors.name ? 'name-error' : undefined}
            aria-invalid={!!errors.name}
            {...register('name')}
          />
          {errors.name && (
            <p id="name-error" className="form-error" role="alert">
              {errors.name.message}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="email" className="form-label">
            Email address <span aria-label="required" className="text-red-700">*</span>
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            className={clsx('form-input', errors.email && 'border-red-500 focus:border-red-500')}
            aria-required="true"
            aria-describedby={errors.email ? 'email-error' : undefined}
            aria-invalid={!!errors.email}
            {...register('email')}
          />
          {errors.email && (
            <p id="email-error" className="form-error" role="alert">
              {errors.email.message}
            </p>
          )}
        </div>
      </div>

      {/* Organisation */}
      <div>
        <label htmlFor="organisation" className="form-label">
          Organisation
        </label>
        <input
          id="organisation"
          type="text"
          autoComplete="organization"
          className="form-input"
          placeholder="Your company or institution"
          {...register('organisation')}
        />
      </div>

      {/* Enquiry type */}
      <div>
        <label htmlFor="enquiryType" className="form-label">
          Type of enquiry <span aria-label="required" className="text-red-700">*</span>
        </label>
        <select
          id="enquiryType"
          className={clsx('form-input', errors.enquiryType && 'border-red-500')}
          aria-required="true"
          aria-describedby={errors.enquiryType ? 'enquiry-type-error' : undefined}
          aria-invalid={!!errors.enquiryType}
          {...register('enquiryType')}
        >
          <option value="">Select an option</option>
          {enquiryTypes.map(({ value, label }) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select>
        {errors.enquiryType && (
          <p id="enquiry-type-error" className="form-error" role="alert">
            {errors.enquiryType.message}
          </p>
        )}
      </div>

      {/* Speaking-specific fields */}
      {showEventFields && (
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-teal-lighter rounded-xl border border-teal/20"
          aria-label="Event details"
        >
          <div>
            <label htmlFor="eventDate" className="form-label">Event date</label>
            <input
              id="eventDate"
              type="date"
              className="form-input"
              min={new Date().toISOString().split('T')[0]}
              {...register('eventDate')}
            />
          </div>
          <div>
            <label htmlFor="eventLocation" className="form-label">Location</label>
            <input
              id="eventLocation"
              type="text"
              className="form-input"
              placeholder="City or virtual"
              {...register('eventLocation')}
            />
          </div>
          <div>
            <label htmlFor="audienceSize" className="form-label">Audience size</label>
            <select id="audienceSize" className="form-input" {...register('audienceSize')}>
              <option value="">Select</option>
              {audienceSizes.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* Message */}
      <div>
        <label htmlFor="message" className="form-label">
          Message <span aria-label="required" className="text-red-700">*</span>
        </label>
        <textarea
          id="message"
          rows={5}
          className={clsx('form-input resize-y', errors.message && 'border-red-500')}
          placeholder="Tell Atif about your event, organisation, or what you're hoping to achieve..."
          aria-required="true"
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
          aria-invalid={!!errors.message}
          {...register('message')}
        />
        <p id="message-hint" className="font-sans text-body-sm text-text-muted mt-1">
          The more context you share, the better Atif can tailor his response.
        </p>
        {errors.message && (
          <p id="message-error" className="form-error" role="alert">
            {errors.message.message}
          </p>
        )}
      </div>

      {/* Error banner */}
      {status === 'error' && (
        <div
          className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl"
          role="alert"
          aria-live="assertive"
        >
          <AlertCircle size={18} className="text-red-700 flex-shrink-0 mt-0.5" aria-hidden="true" />
          <p className="font-sans text-body-sm text-red-700">{errorMessage}</p>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={status === 'submitting'}
        className={clsx(
          'btn-primary w-full justify-center',
          status === 'submitting' && 'opacity-70 cursor-not-allowed'
        )}
        aria-busy={status === 'submitting'}
      >
        {status === 'submitting' ? (
          <>
            <Loader2 size={17} className="animate-spin" aria-hidden="true" />
            Sending...
          </>
        ) : (
          'Send enquiry'
        )}
      </button>

      <p className="font-sans text-body-sm text-text-muted text-center">
        By submitting this form you agree to us contacting you about your enquiry.
        We will never share your details with third parties.
      </p>
    </form>
  )
}
