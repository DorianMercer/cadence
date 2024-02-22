CREATE TABLE products (
  id BIGSERIAL PRIMARY KEY,
  org_id BIGINT NOT NULL REFERENCES organizations(id),
  name TEXT NOT NULL,
  unit_cents BIGINT NOT NULL DEFAULT 0
);
