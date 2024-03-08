CREATE TABLE notes (
  id BIGSERIAL PRIMARY KEY,
  account_id BIGINT REFERENCES accounts(id),
  author TEXT,
  body TEXT NOT NULL
);
