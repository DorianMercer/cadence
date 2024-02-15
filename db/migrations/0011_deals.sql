CREATE TABLE deals (
  id BIGSERIAL PRIMARY KEY,
  account_id BIGINT NOT NULL REFERENCES accounts(id),
  pipeline_id BIGINT NOT NULL REFERENCES pipelines(id),
  stage_id BIGINT NOT NULL REFERENCES stages(id),
  owner_id BIGINT REFERENCES users(id),
  title TEXT NOT NULL,
  amount_cents BIGINT NOT NULL DEFAULT 0,
  close_month TEXT,
  status TEXT NOT NULL DEFAULT 'open'
);
