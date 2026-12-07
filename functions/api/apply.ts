interface D1Result {
  success: boolean
}

interface D1Database {
  prepare(query: string): {
    bind(...values: unknown[]): {
      run(): Promise<D1Result>
    }
  }
}

interface R2ObjectBody {
  arrayBuffer(): Promise<ArrayBuffer>
}

interface R2Bucket {
  put(
    key: string,
    value: ArrayBuffer,
    options?: { httpMetadata?: { contentType?: string }; customMetadata?: Record<string, string> },
  ): Promise<unknown>
  delete(key: string): Promise<void>
}

interface Env {
  DB?: D1Database
  APPLICATIONS_BUCKET?: R2Bucket
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
  APPLICATION_TO?: string
  APPLICATION_FROM?: string
  ALLOWED_ORIGIN?: string
}

interface FunctionContext {
  request: Request
  env: Env
}

const MAX_BODY_BYTES = 16 * 1024 * 1024
const MAX_CV_BYTES = 5 * 1024 * 1024
const MAX_SUPPORTING_BYTES = 10 * 1024 * 1024
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const URL_PATTERN = /^https?:\/\/\S+\.\S+$/i
const ALLOWED_TYPES = new Set([
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
])

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
    },
  })
}

function stringValue(form: FormData, key: string): string {
  const value = form.get(key)
  return typeof value === 'string' ? value.trim() : ''
}

function fileValue(form: FormData, key: string): File | null {
  const value = form.get(key)
  return value instanceof File && value.size > 0 ? value : null
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function safeExtension(file: File): string {
  return file.type === 'application/pdf' ? 'pdf' : 'docx'
}

function isConfigured(env: Env): boolean {
  return Boolean(env.DB && env.APPLICATIONS_BUCKET && env.RESEND_API_KEY && (env.APPLICATION_TO || env.CONTACT_TO) && (env.APPLICATION_FROM || env.CONTACT_FROM))
}

export function onRequestGet({ env }: FunctionContext): Response {
  return jsonResponse({ configured: isConfigured(env) })
}

export async function onRequestPost({ request, env }: FunctionContext): Promise<Response> {
  const origin = request.headers.get('Origin')
  const expectedOrigin = env.ALLOWED_ORIGIN || new URL(request.url).origin
  if (origin && origin !== expectedOrigin) return jsonResponse({ error: 'forbidden' }, 403)

  const contentType = request.headers.get('Content-Type') ?? ''
  if (!contentType.toLowerCase().startsWith('multipart/form-data')) {
    return jsonResponse({ error: 'unsupported_media_type' }, 415)
  }

  const contentLength = Number(request.headers.get('Content-Length') ?? 0)
  if (contentLength > MAX_BODY_BYTES) return jsonResponse({ error: 'payload_too_large' }, 413)

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return jsonResponse({ error: 'invalid_form' }, 400)
  }

  // Honeypot: accept silently without storing automated submissions.
  if (stringValue(form, 'website')) return jsonResponse({ ok: true })

  const fullName = stringValue(form, 'fullName')
  const email = stringValue(form, 'email')
  const phone = stringValue(form, 'phone')
  const location = stringValue(form, 'location')
  const position = stringValue(form, 'position')
  const professionalStatus = stringValue(form, 'status')
  const experience = stringValue(form, 'experience')
  const education = stringValue(form, 'education')
  const certifications = stringValue(form, 'certifications')
  const skills = stringValue(form, 'skills')
  const projects = stringValue(form, 'projects')
  const whyJoin = stringValue(form, 'whyJoin')
  const value = stringValue(form, 'value')
  const portfolio = stringValue(form, 'portfolio')
  const availability = stringValue(form, 'availability')
  const arrangement = stringValue(form, 'arrangement')
  const compensation = stringValue(form, 'compensation')
  const declaration = stringValue(form, 'declaration') === 'true'
  const privacy = stringValue(form, 'privacy') === 'true'
  const cv = fileValue(form, 'cv')
  const supporting = fileValue(form, 'supporting')

  const valid =
    fullName.length >= 2 &&
    fullName.length <= 150 &&
    EMAIL_PATTERN.test(email) &&
    email.length <= 254 &&
    phone.length >= 5 &&
    phone.length <= 50 &&
    location.length >= 2 &&
    location.length <= 150 &&
    position.length >= 1 &&
    position.length <= 150 &&
    professionalStatus.length >= 1 &&
    professionalStatus.length <= 100 &&
    experience.length <= 50 &&
    education.length <= 200 &&
    certifications.length <= 1000 &&
    skills.length >= 20 &&
    skills.length <= 5000 &&
    projects.length >= 20 &&
    projects.length <= 5000 &&
    whyJoin.length >= 20 &&
    whyJoin.length <= 5000 &&
    value.length >= 20 &&
    value.length <= 5000 &&
    (!portfolio || URL_PATTERN.test(portfolio)) &&
    portfolio.length <= 500 &&
    availability.length >= 2 &&
    availability.length <= 200 &&
    arrangement.length >= 2 &&
    arrangement.length <= 2000 &&
    compensation.length <= 1000 &&
    declaration &&
    privacy &&
    cv &&
    ALLOWED_TYPES.has(cv.type) &&
    cv.size <= MAX_CV_BYTES &&
    (!supporting || (ALLOWED_TYPES.has(supporting.type) && supporting.size <= MAX_SUPPORTING_BYTES))

  if (!valid) return jsonResponse({ error: 'invalid_fields' }, 400)
  if (!env.DB || !env.APPLICATIONS_BUCKET) {
    return jsonResponse({ error: 'storage_not_configured' }, 503)
  }
  if (!env.RESEND_API_KEY || !(env.APPLICATION_TO || env.CONTACT_TO) || !(env.APPLICATION_FROM || env.CONTACT_FROM)) {
    return jsonResponse({ error: 'delivery_not_configured' }, 503)
  }

  const applicationId = crypto.randomUUID()
  const cvKey = `applications/${applicationId}/cv.${safeExtension(cv)}`
  const supportingKey = supporting ? `applications/${applicationId}/supporting.${safeExtension(supporting)}` : null
  const submittedAt = new Date().toISOString()

  try {
    await env.APPLICATIONS_BUCKET.put(cvKey, await cv.arrayBuffer(), {
      httpMetadata: { contentType: cv.type },
      customMetadata: { applicationId, documentType: 'cv' },
    })
    if (supporting && supportingKey) {
      await env.APPLICATIONS_BUCKET.put(supportingKey, await supporting.arrayBuffer(), {
        httpMetadata: { contentType: supporting.type },
        customMetadata: { applicationId, documentType: 'supporting' },
      })
    }

    await env.DB.prepare(
      `INSERT INTO applications (
        id, submitted_at, status, full_name, email, phone, location, position,
        professional_status, experience, education, certifications, skills, projects,
        why_join, value_statement, portfolio, availability, arrangement, compensation,
        cv_key, supporting_key, declaration_confirmed, privacy_consent
      ) VALUES (?, ?, 'received', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, 1)`,
    )
      .bind(
        applicationId,
        submittedAt,
        fullName,
        email,
        phone,
        location,
        position,
        professionalStatus,
        experience,
        education,
        certifications,
        skills,
        projects,
        whyJoin,
        value,
        portfolio,
        availability,
        arrangement,
        compensation,
        cvKey,
        supportingKey,
      )
      .run()

    const recipients = (env.APPLICATION_TO || env.CONTACT_TO || '').split(',').map((item) => item.trim()).filter(Boolean)
    const subject = `[Careers application] ${position} — ${fullName}`.replace(/[\r\n]+/g, ' ').slice(0, 180)
    const text = [
      'New RadevSec careers application',
      '',
      `Application ID: ${applicationId}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Location: ${location}`,
      `Position: ${position}`,
      `Professional status: ${professionalStatus}`,
      `Experience: ${experience || 'Not specified'}`,
      `Portfolio: ${portfolio || 'Not provided'}`,
      `CV: private storage reference ${cvKey}`,
      `Supporting document: ${supportingKey || 'Not provided'}`,
      '',
      `Skills: ${skills}`,
      `Projects: ${projects}`,
      `Why join: ${whyJoin}`,
      `Value: ${value}`,
      `Availability: ${availability}`,
      `Arrangement: ${arrangement}`,
      `Compensation: ${compensation || 'Not specified'}`,
    ].join('\n')
    const html = `<div style="font-family:Arial,Helvetica,sans-serif;line-height:1.6;color:#141416"><h1>New RadevSec careers application</h1><p><strong>Application ID:</strong> ${escapeHtml(applicationId)}</p><p><strong>Name:</strong> ${escapeHtml(fullName)}<br><strong>Email:</strong> ${escapeHtml(email)}<br><strong>Phone:</strong> ${escapeHtml(phone)}<br><strong>Location:</strong> ${escapeHtml(location)}<br><strong>Position:</strong> ${escapeHtml(position)}</p><p><strong>Documents:</strong> stored privately under this application ID.</p><p><strong>Why join:</strong><br>${escapeHtml(whyJoin)}</p><p><strong>Value:</strong><br>${escapeHtml(value)}</p></div>`

    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.APPLICATION_FROM || env.CONTACT_FROM,
        to: recipients,
        reply_to: email,
        subject,
        text,
        html,
      }),
    })
    if (!emailResponse.ok) throw new Error(`Notification delivery failed: ${emailResponse.status}`)
    return jsonResponse({ ok: true, applicationId })
  } catch (error) {
    await env.APPLICATIONS_BUCKET.delete(cvKey).catch(() => undefined)
    if (supportingKey) await env.APPLICATIONS_BUCKET.delete(supportingKey).catch(() => undefined)
    console.error('Careers application failed', error instanceof Error ? error.message : 'unknown')
    return jsonResponse({ error: 'application_failed' }, 502)
  }
}
