-- Additive migration; preserves the existing counter setting and admin sessions.
ALTER TABLE portfolio.settings ADD COLUMN IF NOT EXISTS fsd_simulator text
  NOT NULL DEFAULT 'fsd-cyber-sim-worldwide-real-3d';
