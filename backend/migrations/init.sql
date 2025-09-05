CREATE TABLE IF NOT EXISTS events (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  start_ts TIMESTAMP NOT NULL,
  end_ts TIMESTAMP,
  color VARCHAR(30),
  all_day BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT now()
);
