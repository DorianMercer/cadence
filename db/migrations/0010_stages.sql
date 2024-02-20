CREATE TABLE stages (
  id BIGSERIAL PRIMARY KEY,
  pipeline_id BIGINT NOT NULL REFERENCES pipelines(id),
  name TEXT NOT NULL,
  position INT NOT NULL DEFAULT 0,
  probability INT NOT NULL DEFAULT 0
);
