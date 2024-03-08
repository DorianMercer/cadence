CREATE TABLE sequence_steps (
  id BIGSERIAL PRIMARY KEY,
  sequence_id BIGINT NOT NULL REFERENCES sequences(id),
  day INT NOT NULL DEFAULT 0,
  kind TEXT NOT NULL DEFAULT 'email',
  template TEXT
);
