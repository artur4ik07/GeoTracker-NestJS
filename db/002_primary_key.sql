-- Idempotent: adds the covering primary key only if it does not exist yet.
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'locations_pkey' AND conrelid = 'locations'::regclass
  ) THEN
    ALTER TABLE locations
      ADD CONSTRAINT locations_pkey
      PRIMARY KEY (object_id, ts) INCLUDE (latitude, longitude);
  END IF;
END
$$;