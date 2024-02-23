CREATE TABLE activities (
  id BIGSERIAL PRIMARY KEY,
  account_id BIGINT REFERENCES accounts(id),
  deal_id BIGINT REFERENCES deals(id),
  user_id BIGINT REFERENCES users(id),
  kind TEXT NOT NULL DEFAULT 'call',
  subject TEXT,
  at TIMESTAMPTZ
);
