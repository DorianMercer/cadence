CREATE TABLE quotas (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT NOT NULL REFERENCES users(id),
  period TEXT NOT NULL,
  amount_cents BIGINT NOT NULL
);
