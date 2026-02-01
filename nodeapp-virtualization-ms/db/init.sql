-- Create DB objects (run inside appdb)
CREATE TABLE IF NOT EXISTS hits (
  id SERIAL PRIMARY KEY,
  app_name TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Permissions (run if table owned by other user)
GRANT USAGE ON SCHEMA public TO appuser;
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLE hits TO appuser;

ALTER DEFAULT PRIVILEGES IN SCHEMA public
GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO appuser;