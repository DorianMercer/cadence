CREATE TABLE leads (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  source_id BIGINT REFERENCES lead_sources(id),
  owner_id BIGINT REFERENCES users(id),
  name TEXT NOT NULL,
  company TEXT,
  email TEXT,
  company_size INT NOT NULL DEFAULT 0,
  budget_cents BIGINT NOT NULL DEFAULT 0,
  engagement INT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'new'
);
