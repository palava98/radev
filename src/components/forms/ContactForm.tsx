import { useEffect, useRef, useState, type FormEvent } from 'react'
import { AlertTriangle, CheckCircle2, Loader2 } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { plans } from '../../data/plans'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'
import { Notice } from '../ui/Notice'

type Fields = {
  name: string
  email: string
  organisation: string
  subject: string
  message: string
  consent: boolean
  website: string
}

type FieldErrors = Partial<Record<keyof Fields, string>>
type FormStatus = 'idle' | 'submitting' | 'success' | 'error'
type DeliveryStatus = 'checking' | 'configured' | 'unconfigured' | 'unavailable'

const initialFields: Fields = {
  name: '',
  email: '',
  organisation: '',
  subject: '',
  message: '',
  consent: false,
  website: '',
}

const subjects = [
  'General enquiry',
  'Vulnerability assessment',
  'Penetration testing',
  'Security awareness training',
  'Cloud security',
  'Incident response',
  'Threat intelligence',
  'Compliance and risk',
  'Subscription plans',
  'Other',
]

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(fields: Fields): FieldErrors {
  const errors: FieldErrors = {}

  if (fields.name.trim().length < 2) {
    errors.name = 'Enter your name (at least 2 characters).'
  } else if (fields.name.trim().length > 100) {
    errors.name = 'Name must be 100 characters or fewer.'
  }

  if (!fields.email.trim()) {
    errors.email = 'Enter your business email address.'
  } else if (!emailPattern.test(fields.email.trim()) || fields.email.length > 254) {
    errors.email = 'Enter a valid email address.'
  }

  if (fields.organisation.trim().length < 2) {
    errors.organisation = 'Enter your organisation name.'
  } else if (fields.organisation.trim().length > 150) {
    errors.organisation = 'Organisation must be 150 characters or fewer.'
  }

  if (!fields.subject) {
    errors.subject = 'Select a subject.'
  }

  if (fields.message.trim().length < 20) {
    errors.message = 'Describe your enquiry in at least 20 characters.'
  } else if (fields.message.length > 5000) {
    errors.message = 'Message must be 5,000 characters or fewer.'
  }

  if (!fields.consent) {
    errors.consent = 'Confirm that RADEVSEC may use your details to respond.'
  }

  return errors
}

export function ContactForm() {
  const [searchParams] = useSearchParams()
  const planSlug = searchParams.get('plan')
  const selectedPlan = plans.find((plan) => plan.slug === planSlug)

  const [fields, setFields] = useState<Fields>({
    ...initialFields,
    subject: selectedPlan ? 'Subscription plans' : '',
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [status, setStatus] = useState<FormStatus>('idle')
  const [formMessage, setFormMessage] = useState('')
  const [delivery, setDelivery] = useState<DeliveryStatus>('checking')
  const errorSummaryRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (selectedPlan) {
      setFields((current) => ({ ...current, subject: 'Subscription plans' }))
    }
  }, [selectedPlan])

  useEffect(() => {
    let cancelled = false

    fetch('/api/contact', { headers: { Accept: 'application/json' } })
      .then(async (response) => {
        if (!response.ok) throw new Error('Unavailable')
        const data = (await response.json()) as { configured?: boolean }
        if (cancelled) return
        setDelivery(data.configured ? 'configured' : 'unconfigured')
      })
      .catch(() => {
        if (!cancelled) setDelivery('unavailable')
      })

    return () => {
      cancelled = true
    }
  }, [])

  const updateField = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
    if (status === 'error') {
      setStatus('idle')
      setFormMessage('')
    }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (fields.website) {
      setStatus('success')
      return
    }

    const nextErrors = validate(fields)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setFormMessage('Please check the highlighted fields before submitting.')
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
      return
    }

    setStatus('submitting')
    setFormMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: fields.name.trim(),
          email: fields.email.trim(),
          organisation: fields.organisation.trim(),
          subject: fields.subject,
          message: fields.message.trim(),
          consent: fields.consent,
          plan: selectedPlan?.name ?? null,
        }),
      })

      if (!response.ok) {
        if (response.status === 503) {
          setDelivery('unconfigured')
          throw new Error(
            'The contact form is not yet connected to an email delivery service. Your message has not been sent.',
          )
        }
        if (response.status === 429) {
          throw new Error(
            'Too many submissions have been received from this connection. Please try again later.',
          )
        }
        if (response.status === 400) {
          throw new Error('Some details could not be accepted. Please review the form and try again.')
        }
        throw new Error('Your message could not be sent. Please try again later.')
      }

      setStatus('success')
      setFormMessage('')
    } catch (error) {
      setStatus('error')
      setFormMessage(
        error instanceof Error
          ? error.message
          : 'Your message could not be sent. Please try again later.',
      )
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus()
      })
    }
  }

  const resetForm = () => {
    setFields({ ...initialFields })
    setErrors({})
    setStatus('idle')
    setFormMessage('')
  }

  if (status === 'success') {
    return (
      <div className="border border-line bg-white p-6 sm:p-8">
        <CheckCircle2 aria-hidden="true" className="h-8 w-8 text-brand" strokeWidth={1.5} />
        <h3 className="display-3 mt-5 text-ink">Enquiry submitted</h3>
        <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
          Your message has been submitted. We will respond using the details you provided.
        </p>
        <button
          type="button"
          onClick={resetForm}
          className="mt-6 text-sm font-semibold text-ink underline decoration-brand/50 underline-offset-4 transition-colors hover:decoration-brand"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {selectedPlan ? (
        <p className="border-l-2 border-brand pl-3 text-xs leading-relaxed text-muted">
          Your enquiry will be treated as a question about the{' '}
          <span className="font-semibold text-ink">{selectedPlan.name}</span> plan.
        </p>
      ) : null}

      {delivery === 'unconfigured' || delivery === 'unavailable' ? (
        <Notice tone="warning" icon={<AlertTriangle className="h-4 w-4" />}>
          <span className="font-semibold text-ink">Form delivery is not yet active. </span>
          {delivery === 'unavailable'
            ? 'This preview environment does not run the contact function. Entries can be validated but cannot be sent.'
            : 'The form is waiting for email delivery to be configured. Submissions cannot be delivered until that is complete.'}
        </Notice>
      ) : null}

      {status === 'error' && formMessage ? (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          className="border border-brand/30 bg-brand-soft p-4 text-sm leading-relaxed text-ink outline-none"
        >
          <p className="font-semibold">The form could not be submitted.</p>
          <p className="mt-1">{formMessage}</p>
          {Object.keys(errors).length > 0 ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs">
              {Object.entries(errors).map(([key, message]) => (
                <li key={key}>{message}</li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-xs font-semibold text-ink">
            Name <span className="text-brand">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            autoComplete="name"
            value={fields.name}
            onChange={(event) => updateField('name', event.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'name-error' : undefined}
            className={cn(
              'mt-2 h-12 w-full rounded-none border bg-white px-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/45 focus:border-brand focus:ring-2 focus:ring-brand/15',
              errors.name ? 'border-brand' : 'border-line',
            )}
            placeholder="Your full name"
          />
          {errors.name ? (
            <p id="name-error" className="mt-1.5 text-xs text-brand">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-xs font-semibold text-ink">
            Business email <span className="text-brand">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            value={fields.email}
            onChange={(event) => updateField('email', event.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            className={cn(
              'mt-2 h-12 w-full rounded-none border bg-white px-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/45 focus:border-brand focus:ring-2 focus:ring-brand/15',
              errors.email ? 'border-brand' : 'border-line',
            )}
            placeholder="name@organisation.com"
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-brand">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="organisation" className="text-xs font-semibold text-ink">
            Organisation <span className="text-brand">*</span>
          </label>
          <input
            id="organisation"
            name="organisation"
            type="text"
            autoComplete="organization"
            value={fields.organisation}
            onChange={(event) => updateField('organisation', event.target.value)}
            aria-invalid={Boolean(errors.organisation)}
            aria-describedby={errors.organisation ? 'organisation-error' : undefined}
            className={cn(
              'mt-2 h-12 w-full rounded-none border bg-white px-3.5 text-[15px] text-ink outline-none transition-colors placeholder:text-muted/45 focus:border-brand focus:ring-2 focus:ring-brand/15',
              errors.organisation ? 'border-brand' : 'border-line',
            )}
            placeholder="Your organisation"
          />
          {errors.organisation ? (
            <p id="organisation-error" className="mt-1.5 text-xs text-brand">
              {errors.organisation}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="subject" className="text-xs font-semibold text-ink">
            Subject <span className="text-brand">*</span>
          </label>
          <select
            id="subject"
            name="subject"
            value={fields.subject}
            onChange={(event) => updateField('subject', event.target.value)}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? 'subject-error' : undefined}
            className={cn(
              'mt-2 h-12 w-full rounded-none border bg-white px-3.5 text-[15px] text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15',
              fields.subject ? 'text-ink' : 'text-muted/60',
              errors.subject ? 'border-brand' : 'border-line',
            )}
          >
            <option value="">Select a subject</option>
            {subjects.map((subject) => (
              <option key={subject} value={subject}>
                {subject}
              </option>
            ))}
          </select>
          {errors.subject ? (
            <p id="subject-error" className="mt-1.5 text-xs text-brand">
              {errors.subject}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="message" className="text-xs font-semibold text-ink">
            Message <span className="text-brand">*</span>
          </label>
          <span className="font-mono text-[9.5px] tracking-[0.08em] text-muted/60">
            {fields.message.length.toLocaleString('en-US')} / 5,000
          </span>
        </div>
        <textarea
          id="message"
          name="message"
          rows={6}
          maxLength={5000}
          value={fields.message}
          onChange={(event) => updateField('message', event.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'message-error' : 'message-hint'}
          className={cn(
            'mt-2 w-full resize-y rounded-none border bg-white px-3.5 py-3 text-[15px] leading-relaxed text-ink outline-none transition-colors placeholder:text-muted/45 focus:border-brand focus:ring-2 focus:ring-brand/15',
            errors.message ? 'border-brand' : 'border-line',
          )}
          placeholder="Describe your organisation, the systems involved and what you need help with."
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-xs text-brand">
            {errors.message}
          </p>
        ) : (
          <p id="message-hint" className="mt-1.5 text-xs text-muted/70">
            Do not include passwords, access keys or sensitive personal data in this form.
          </p>
        )}
      </div>

      <div className="border-t border-line pt-5">
        <div className="flex items-start gap-3">
          <input
            id="consent"
            name="consent"
            type="checkbox"
            checked={fields.consent}
            onChange={(event) => updateField('consent', event.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? 'consent-error' : undefined}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#e11b2c]"
          />
          <label htmlFor="consent" className="text-xs leading-relaxed text-muted">
            I agree that RADEVSEC may use the details I provide to respond to this enquiry. See the{' '}
            <Link
              to="/privacy"
              onClick={(event) => event.stopPropagation()}
              className="text-ink underline decoration-brand/50 underline-offset-2 hover:decoration-brand"
            >
              Privacy Policy
            </Link>
            . <span className="text-brand">*</span>
          </label>
        </div>
        {errors.consent ? (
          <p id="consent-error" className="mt-1.5 text-xs text-brand">
            {errors.consent}
          </p>
        ) : null}
      </div>

      {/* Honeypot: hidden from users and assistive technology. */}
      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={fields.website}
          onChange={(event) => updateField('website', event.target.value)}
        />
      </div>

      <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] leading-relaxed text-muted/70">
          Fields marked <span className="text-brand">*</span> are required.
        </p>
        <Button type="submit" disabled={status === 'submitting'} showArrow={status !== 'submitting'}>
          {status === 'submitting' ? (
            <>
              <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin" />
              Sending…
            </>
          ) : (
            'Send enquiry'
          )}
        </Button>
      </div>
    </form>
  )
}
