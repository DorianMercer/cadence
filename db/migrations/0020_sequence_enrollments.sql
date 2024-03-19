CREATE TABLE sequence_enrollments (
  id BIGSERIAL PRIMARY KEY,
  sequence_id BIGINT NOT NULL REFERENCES sequences(id),
  contact_id BIGINT NOT NULL REFERENCES contacts(id),
  current_day INT NOT NULL DEFAULT 0,
  status TEXT NOT NULL DEFAULT 'active'
);
