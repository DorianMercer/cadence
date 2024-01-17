CREATE TABLE accounts (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  owner_id BIGINT REFERENCES users(id),
  name TEXT NOT NULL,
  domain TEXT,
  industry TEXT,
  employees INT NOT NULL DEFAULT 0
);
