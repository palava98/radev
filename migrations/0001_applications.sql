CREATE TABLE IF NOT EXISTS applications (
  id TEXT PRIMARY KEY,
  submitted_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'received',
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  location TEXT NOT NULL,
  position TEXT NOT NULL,
  professional_status TEXT NOT NULL,
  experience TEXT,
  education TEXT,
  certifications TEXT,
  skills TEXT NOT NULL,
  projects TEXT NOT NULL,
  why_join TEXT NOT NULL,
  value_statement TEXT NOT NULL,
  portfolio TEXT,
  availability TEXT NOT NULL,
  arrangement TEXT NOT NULL,
  compensation TEXT,
  cv_key TEXT NOT NULL,
  supporting_key TEXT,
  declaration_confirmed INTEGER NOT NULL,
  privacy_consent INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS applications_submitted_at_idx
  ON applications (submitted_at);

CREATE INDEX IF NOT EXISTS applications_status_idx
  ON applications (status);
