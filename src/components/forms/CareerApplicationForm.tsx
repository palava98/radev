import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from 'react'
import { AlertTriangle, CheckCircle2, Loader2, UploadCloud } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { roleOptions } from '../../data/careers'
import { cn } from '../../lib/utils'
import { Button } from '../ui/Button'
import { Notice } from '../ui/Notice'

type Fields = {
  fullName: string
  email: string
  phone: string
  location: string
  position: string
  status: string
  experience: string
  education: string
  certifications: string
  skills: string
  projects: string
  whyJoin: string
  value: string
  portfolio: string
  availability: string
  arrangement: string
  compensation: string
  declaration: boolean
  privacy: boolean
  website: string
}

type Errors = Partial<Record<keyof Fields | 'cv' | 'supporting', string>>
type Status = 'idle' | 'submitting' | 'success' | 'error'

const initialFields: Fields = {
  fullName: '',
  email: '',
  phone: '',
  location: '',
  position: '',
  status: '',
  experience: '',
  education: '',
  certifications: '',
  skills: '',
  projects: '',
  whyJoin: '',
  value: '',
  portfolio: '',
  availability: '',
  arrangement: '',
  compensation: '',
  declaration: false,
  privacy: false,
  website: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const urlPattern = /^https?:\/\/\S+\.\S+$/i
const allowedFileTypes = [
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
]
const maxCvBytes = 5 * 1024 * 1024
const maxSupportingBytes = 10 * 1024 * 1024

function validate(fields: Fields, cv: File | null, supporting: File | null): Errors {
  const errors: Errors = {}
  const requiredText: Array<[keyof Fields, string, number]> = [
    ['fullName', 'Enter your full name.', 2],
    ['phone', 'Enter a phone number including country code.', 5],
    ['location', 'Enter your current country and city.', 2],
    ['position', 'Select a position.', 1],
    ['status', 'Select your current professional status.', 1],
    ['skills', 'Describe your technical skills and professional competencies.', 20],
    ['projects', 'Describe relevant experience or projects.', 20],
    ['whyJoin', 'Explain why you want to join RadevSec.', 20],
    ['value', 'Explain what value you would bring to the company.', 20],
    ['availability', 'Tell us when you could begin.', 2],
    ['arrangement', 'Tell us about your availability or preferred engagement arrangement.', 2],
  ]

  for (const [key, message, minimum] of requiredText) {
    const value = fields[key]
    if (typeof value !== 'string' || value.trim().length < minimum) errors[key] = message
  }

  if (!fields.email.trim() || !emailPattern.test(fields.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (fields.portfolio.trim() && !urlPattern.test(fields.portfolio.trim())) {
    errors.portfolio = 'Enter a complete URL beginning with https://.'
  }
  if (!cv) {
    errors.cv = 'Upload your CV or resume.'
  } else if (!allowedFileTypes.includes(cv.type)) {
    errors.cv = 'CV must be a PDF or DOCX file.'
  } else if (cv.size > maxCvBytes) {
    errors.cv = 'CV must be 5 MB or smaller.'
  }
  if (supporting) {
    if (!allowedFileTypes.includes(supporting.type)) {
      errors.supporting = 'Supporting document must be a PDF or DOCX file.'
    } else if (supporting.size > maxSupportingBytes) {
      errors.supporting = 'Supporting document must be 10 MB or smaller.'
    }
  }
  if (!fields.declaration) {
    errors.declaration = 'Confirm the recruitment declaration.'
  }
  if (!fields.privacy) {
    errors.privacy = 'Give consent for recruitment data processing.'
  }
  return errors
}

export function CareerApplicationForm() {
  const [searchParams] = useSearchParams()
  const [fields, setFields] = useState<Fields>({
    ...initialFields,
    position: searchParams.get('role') ?? '',
  })
  const [cv, setCv] = useState<File | null>(null)
  const [supporting, setSupporting] = useState<File | null>(null)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')
  const [storageStatus, setStorageStatus] = useState<'checking' | 'ready' | 'inactive'>('checking')
  const errorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const role = searchParams.get('role')
    if (role && roleOptions.includes(role as (typeof roleOptions)[number])) {
      setFields((current) => ({ ...current, position: role }))
    }
  }, [searchParams])

  useEffect(() => {
    let cancelled = false
    fetch('/api/apply', { headers: { Accept: 'application/json' } })
      .then(async (response) => {
        if (!response.ok) throw new Error('Unavailable')
        const data = (await response.json()) as { configured?: boolean }
        if (!cancelled) setStorageStatus(data.configured ? 'ready' : 'inactive')
      })
      .catch(() => {
        if (!cancelled) setStorageStatus('inactive')
      })
    return () => {
      cancelled = true
    }
  }, [])

  const update = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((current) => ({ ...current, [key]: value }))
    setErrors((current) => {
      if (!current[key]) return current
      const next = { ...current }
      delete next[key]
      return next
    })
  }

  const fileUpdate =
    (key: 'cv' | 'supporting') => (event: ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0] ?? null
      if (key === 'cv') setCv(file)
      else setSupporting(file)
      setErrors((current) => ({ ...current, [key]: undefined }))
    }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (fields.website) return
    const nextErrors = validate(fields, cv, supporting)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      setStatus('error')
      setMessage('Please check the highlighted fields before submitting.')
      requestAnimationFrame(() => errorRef.current?.focus())
      return
    }

    setStatus('submitting')
    setMessage('')
    const data = new FormData()
    Object.entries(fields).forEach(([key, value]) => {
      if (key !== 'website') data.append(key, String(value))
    })
    data.append('cv', cv as File)
    if (supporting) data.append('supporting', supporting)

    try {
      const response = await fetch('/api/apply', { method: 'POST', body: data })
      if (!response.ok) {
        if (response.status === 503) {
          throw new Error('Application storage is not active on this deployment yet.')
        }
        if (response.status === 413) {
          throw new Error('One of the uploaded files is too large.')
        }
        if (response.status === 400) {
          throw new Error('Some application details were not accepted. Please review the form.')
        }
        throw new Error('Your application could not be submitted. Please try again later.')
      }
      setStatus('success')
    } catch (error) {
      setStatus('error')
      setMessage(error instanceof Error ? error.message : 'Your application could not be submitted.')
      requestAnimationFrame(() => errorRef.current?.focus())
    }
  }

  if (status === 'success') {
    return (
      <div className="border border-line bg-white p-6 sm:p-8">
        <CheckCircle2 aria-hidden="true" className="h-9 w-9 text-brand" strokeWidth={1.5} />
        <h3 className="display-3 mt-5 text-ink">Application received</h3>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted">
          Thank you for your interest in RadevSec. Your application and documents were submitted
          securely. Shortlisted applicants will be contacted using the details provided.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
      <Notice tone="neutral" icon={<UploadCloud className="h-5 w-5" />}>
        Applications are stored privately for recruitment review. CVs must be PDF or DOCX and no
        larger than 5 MB. Supporting documents may be up to 10 MB.
      </Notice>
      {storageStatus === 'inactive' ? (
        <Notice tone="warning" icon={<AlertTriangle className="h-4 w-4" />}>
          <span className="font-semibold text-ink">Application storage is not active on this deployment. </span>
          The form can be completed, but submissions will remain unavailable until the private
          recruitment storage and notification service are configured.
        </Notice>
      ) : null}
      {status === 'error' && message ? (
        <div ref={errorRef} tabIndex={-1} role="alert" className="border border-brand/30 bg-brand-soft p-4 outline-none">
          <p className="font-semibold text-ink">The application could not be submitted.</p>
          <p className="mt-1 text-sm text-ink/75">{message}</p>
          {Object.values(errors).filter(Boolean).length ? (
            <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-ink/75">
              {Object.values(errors).filter(Boolean).map((error) => <li key={error}>{error}</li>)}
            </ul>
          ) : null}
        </div>
      ) : null}

      <fieldset className="space-y-5">
        <legend className="display-3 text-ink">Personal information</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <TextField label="Full name" required value={fields.fullName} error={errors.fullName} onChange={(value) => update('fullName', value)} />
          <TextField label="Email address" required type="email" value={fields.email} error={errors.email} onChange={(value) => update('email', value)} />
          <TextField label="Phone number, including country code" required value={fields.phone} error={errors.phone} onChange={(value) => update('phone', value)} placeholder="+237 ..." />
          <TextField label="Current country and city" required value={fields.location} error={errors.location} onChange={(value) => update('location', value)} />
        </div>
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="display-3 text-ink">Position and background</legend>
        <div className="grid gap-5 sm:grid-cols-2">
          <SelectField label="Position applying for" required value={fields.position} error={errors.position} options={roleOptions} onChange={(value) => update('position', value)} />
          <SelectField label="Current professional status" required value={fields.status} error={errors.status} options={['Employed', 'Self-employed / Freelancer', 'Student', 'Recent graduate', 'Currently seeking opportunities', 'Other']} onChange={(value) => update('status', value)} />
          <SelectField label="Years of relevant experience" value={fields.experience} options={['Less than 1 year', '1–2 years', '3–5 years', '6–10 years', 'More than 10 years']} onChange={(value) => update('experience', value)} />
          <TextField label="Highest educational qualification" value={fields.education} onChange={(value) => update('education', value)} />
          <TextField label="Relevant certifications" value={fields.certifications} onChange={(value) => update('certifications', value)} />
        </div>
        <TextAreaField label="Technical skills and professional competencies" required value={fields.skills} error={errors.skills} onChange={(value) => update('skills', value)} />
        <TextAreaField label="Brief description of relevant experience or projects" required value={fields.projects} error={errors.projects} onChange={(value) => update('projects', value)} />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="display-3 text-ink">Application statement</legend>
        <TextAreaField label="Why do you want to join RadevSec?" required value={fields.whyJoin} error={errors.whyJoin} onChange={(value) => update('whyJoin', value)} />
        <TextAreaField label="What value would you bring to the company?" required value={fields.value} error={errors.value} onChange={(value) => update('value', value)} />
        <TextField label="Portfolio, LinkedIn, GitHub, or professional website" type="url" value={fields.portfolio} error={errors.portfolio} onChange={(value) => update('portfolio', value)} placeholder="https://..." />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="display-3 text-ink">Availability and expectations</legend>
        <TextField label="Availability to begin" required value={fields.availability} error={errors.availability} onChange={(value) => update('availability', value)} placeholder="For example, immediately or from January 2027" />
        <TextAreaField label="Expected engagement arrangement or availability" required value={fields.arrangement} error={errors.arrangement} onChange={(value) => update('arrangement', value)} description="You may simply write that you would prefer to discuss this privately." />
        <TextAreaField label="Compensation expectations" value={fields.compensation} onChange={(value) => update('compensation', value)} description="Optional. You may write that you would prefer to discuss this privately." />
      </fieldset>

      <fieldset className="space-y-5">
        <legend className="display-3 text-ink">Documents</legend>
        <FileField label="CV / Resume" required file={cv} error={errors.cv} accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={fileUpdate('cv')} />
        <FileField label="Supporting documents or portfolio" file={supporting} error={errors.supporting} accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={fileUpdate('supporting')} />
      </fieldset>

      <fieldset className="space-y-4 border-t border-line pt-6">
        <legend className="sr-only">Declarations and consent</legend>
        <CheckField checked={fields.declaration} error={errors.declaration} onChange={(value) => update('declaration', value)}>
          I confirm that the information provided in this application is accurate to the best of my knowledge. I understand that RadevSec is an early-stage company and that any engagement arrangement, responsibilities, availability, and compensation expectations will be discussed before work begins.
        </CheckField>
        <CheckField checked={fields.privacy} error={errors.privacy} onChange={(value) => update('privacy', value)}>
          I consent to RadevSec processing the information I have submitted for recruitment and application-review purposes. See the <Link to="/privacy" className="text-ink underline decoration-brand/50 underline-offset-2 hover:decoration-brand">Privacy Policy</Link>.
        </CheckField>
      </fieldset>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="career-website">Website</label>
        <input id="career-website" value={fields.website} onChange={(event) => update('website', event.target.value)} tabIndex={-1} autoComplete="off" />
      </div>
      <div className="flex flex-col gap-3 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">Required fields are marked with <span className="text-brand">*</span>.</p>
        <Button type="submit" disabled={status === 'submitting'} showArrow={status !== 'submitting'}>
          {status === 'submitting' ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Submitting…</> : 'Submit application'}
        </Button>
      </div>
    </form>
  )
}

function TextField({ label, value, onChange, error, required, type = 'text', placeholder }: { label: string; value: string; onChange: (value: string) => void; error?: string; required?: boolean; type?: string; placeholder?: string }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <div><label htmlFor={id} className="text-xs font-semibold text-ink">{label} {required ? <span className="text-brand">*</span> : null}</label><input id={id} type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} className={cn('mt-2 h-12 w-full rounded-none border bg-white px-3.5 text-[15px] text-ink outline-none placeholder:text-muted/45 focus:border-brand focus:ring-2 focus:ring-brand/15', error ? 'border-brand' : 'border-line')} />{error ? <p className="mt-1.5 text-xs text-brand">{error}</p> : null}</div>
}

function TextAreaField({ label, value, onChange, error, required, description }: { label: string; value: string; onChange: (value: string) => void; error?: string; required?: boolean; description?: string }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <div><label htmlFor={id} className="text-xs font-semibold text-ink">{label} {required ? <span className="text-brand">*</span> : null}</label><textarea id={id} rows={5} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} className={cn('mt-2 w-full resize-y rounded-none border bg-white px-3.5 py-3 text-[15px] leading-relaxed text-ink outline-none placeholder:text-muted/45 focus:border-brand focus:ring-2 focus:ring-brand/15', error ? 'border-brand' : 'border-line')} />{description ? <p className="mt-1.5 text-xs text-muted">{description}</p> : null}{error ? <p className="mt-1.5 text-xs text-brand">{error}</p> : null}</div>
}

function SelectField({ label, value, onChange, error, required, options }: { label: string; value: string; onChange: (value: string) => void; error?: string; required?: boolean; options: readonly string[] }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <div><label htmlFor={id} className="text-xs font-semibold text-ink">{label} {required ? <span className="text-brand">*</span> : null}</label><select id={id} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={Boolean(error)} className={cn('mt-2 h-12 w-full rounded-none border bg-white px-3.5 text-[15px] text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/15', error ? 'border-brand' : 'border-line')}><option value="">Select an option</option>{options.map((option) => <option key={option} value={option}>{option}</option>)}</select>{error ? <p className="mt-1.5 text-xs text-brand">{error}</p> : null}</div>
}

function FileField({ label, file, onChange, error, required, accept }: { label: string; file: File | null; onChange: (event: ChangeEvent<HTMLInputElement>) => void; error?: string; required?: boolean; accept: string }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return <div><label htmlFor={id} className="text-xs font-semibold text-ink">{label} {required ? <span className="text-brand">*</span> : null}</label><input id={id} type="file" accept={accept} onChange={onChange} aria-invalid={Boolean(error)} className={cn('mt-2 block w-full border bg-white p-3 text-sm text-muted file:mr-4 file:border-0 file:bg-ink file:px-4 file:py-2 file:text-xs file:font-semibold file:text-white hover:file:bg-charcoal', error ? 'border-brand' : 'border-line')} />{file ? <p className="mt-1.5 text-xs text-muted">{file.name} · {(file.size / 1024 / 1024).toFixed(2)} MB</p> : null}{error ? <p className="mt-1.5 text-xs text-brand">{error}</p> : null}</div>
}

function CheckField({ checked, onChange, error, children }: { checked: boolean; onChange: (value: boolean) => void; error?: string; children: React.ReactNode }) {
  return <div><div className="flex items-start gap-3"><input type="checkbox" checked={checked} onChange={(event) => onChange(event.target.checked)} className="mt-0.5 h-4 w-4 shrink-0 accent-[#e11b2c]" /> <p className="text-xs leading-relaxed text-muted">{children} <span className="text-brand">*</span></p></div>{error ? <p className="mt-1.5 text-xs text-brand">{error}</p> : null}</div>
}
