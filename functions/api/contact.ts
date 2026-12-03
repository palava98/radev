interface Env {
  RESEND_API_KEY?: string
  CONTACT_TO?: string
  CONTACT_FROM?: string
  CONTACT_SUBJECT_PREFIX?: string
  ALLOWED_ORIGIN?: string
}

interface FunctionContext {
  request: Request
  env: Env
}

const MAX_BODY_BYTES = 32_000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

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

function isConfigured(env: Env): boolean {
  return Boolean(env.RESEND_API_KEY && env.CONTACT_TO && env.CONTACT_FROM)
}

function readString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : ''
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

function nl2br(value: string): string {
  return escapeHtml(value).replaceAll('\n', '<br />')
}

export function onRequestGet({ env }: FunctionContext): Response {
  return jsonResponse({ configured: isConfigured(env) })
}

export async function onRequestPost({ request, env }: FunctionContext): Promise<Response> {
  const origin = request.headers.get('Origin')
  const expectedOrigin = env.ALLOWED_ORIGIN || new URL(request.url).origin

  if (origin && origin !== expectedOrigin) {
    return jsonResponse({ error: 'forbidden' }, 403)
  }

  const contentType = request.headers.get('Content-Type') ?? ''
  if (!contentType.toLowerCase().startsWith('application/json')) {
    return jsonResponse({ error: 'unsupported_media_type' }, 415)
  }

  const raw = await request.text()
  if (raw.length > MAX_BODY_BYTES) {
    return jsonResponse({ error: 'payload_too_large' }, 413)
  }

  let payload: unknown
  try {
    payload = JSON.parse(raw)
  } catch {
    return jsonResponse({ error: 'invalid_json' }, 400)
  }

  if (typeof payload !== 'object' || payload === null || Array.isArray(payload)) {
    return jsonResponse({ error: 'invalid_payload' }, 400)
  }

  const body = payload as Record<string, unknown>

  // Honeypot: accept silently so automated submissions do not receive a signal.
  if (readString(body.website)) {
    return jsonResponse({ ok: true })
  }

  const name = readString(body.name)
  const email = readString(body.email)
  const organisation = readString(body.organisation)
  const subject = readString(body.subject)
  const message = readString(body.message)
  const plan = readString(body.plan)
  const consent = body.consent === true

  if (
    name.length < 2 ||
    name.length > 100 ||
    email.length > 254 ||
    !EMAIL_PATTERN.test(email) ||
    organisation.length < 2 ||
    organisation.length > 150 ||
    subject.length < 1 ||
    subject.length > 150 ||
    message.length < 20 ||
    message.length > 5000 ||
    plan.length > 100 ||
    !consent
  ) {
    return jsonResponse({ error: 'invalid_fields' }, 400)
  }

  if (!isConfigured(env)) {
    return jsonResponse(
      {
        error: 'not_configured',
        message: 'Contact form delivery has not been configured on this deployment.',
      },
      503,
    )
  }

  const recipients = (env.CONTACT_TO ?? '')
    .split(',')
    .map((value) => value.trim())
    .filter(Boolean)

  const prefix = env.CONTACT_SUBJECT_PREFIX?.trim() || '[Website enquiry]'
  const subjectLine = `${prefix} ${subject} — ${organisation}`.replace(/[\r\n]+/g, ' ').slice(0, 180)

  const plainText = [
    'New enquiry from the RADEVSEC website',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Organisation: ${organisation}`,
    `Subject: ${subject}`,
    plan ? `Plan interest: ${plan}` : null,
    '',
    'Message:',
    message,
    '',
    'Consent to be contacted: yes',
  ]
    .filter((line): line is string => line !== null)
    .join('\n')

  const html = `
    <div style="font-family: Arial, Helvetica, sans-serif; color: #141416; line-height: 1.6; max-width: 640px;">
      <h1 style="font-size: 20px; margin: 0 0 16px;">New website enquiry</h1>
      <table style="border-collapse: collapse; width: 100%; font-size: 14px;">
        <tr><td style="padding: 6px 0; color: #5f5f66; width: 150px;">Name</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5f5f66;">Email</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5f5f66;">Organisation</td><td>${escapeHtml(organisation)}</td></tr>
        <tr><td style="padding: 6px 0; color: #5f5f66;">Subject</td><td>${escapeHtml(subject)}</td></tr>
        ${plan ? `<tr><td style="padding: 6px 0; color: #5f5f66;">Plan interest</td><td>${escapeHtml(plan)}</td></tr>` : ''}
      </table>
      <div style="margin-top: 20px; padding-top: 16px; border-top: 1px solid #e2e2de;">
        <p style="font-size: 13px; color: #5f5f66; margin: 0 0 8px;">Message</p>
        <p style="white-space: normal; font-size: 14px; margin: 0;">${nl2br(message)}</p>
      </div>
      <p style="margin-top: 20px; font-size: 12px; color: #5f5f66;">Consent to be contacted: yes</p>
    </div>
  `

  let response: Response
  try {
    response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM,
        to: recipients,
        reply_to: email,
        subject: subjectLine,
        text: plainText,
        html,
      }),
    })
  } catch (error) {
    console.error('Contact delivery request failed', error instanceof Error ? error.message : 'unknown')
    return jsonResponse({ error: 'delivery_failed' }, 502)
  }

  if (!response.ok) {
    console.error('Contact delivery rejected by provider', response.status)
    return jsonResponse({ error: 'delivery_failed' }, 502)
  }

  return jsonResponse({ ok: true })
}
