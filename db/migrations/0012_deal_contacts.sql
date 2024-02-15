CREATE TABLE deal_contacts (
  deal_id BIGINT NOT NULL REFERENCES deals(id),
  contact_id BIGINT NOT NULL REFERENCES contacts(id),
  role TEXT,
  PRIMARY KEY (deal_id, contact_id)
);
