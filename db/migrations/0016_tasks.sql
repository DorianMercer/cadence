CREATE TABLE tasks (
  id BIGSERIAL PRIMARY KEY,
  user_id BIGINT REFERENCES users(id),
  deal_id BIGINT REFERENCES deals(id),
  title TEXT NOT NULL,
  due_on DATE,
  done BOOLEAN NOT NULL DEFAULT false
);
