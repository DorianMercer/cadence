CREATE TABLE contacts (
  id BIGSERIAL PRIMARY KEY,
  account_id BIGINT NOT NULL REFERENCES accounts(id),
  name TEXT NOT NULL,
  title TEXT,
  email TEXT NOT NULL,
  phone TEXT
);
