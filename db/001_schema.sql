-- Table without primary key: the PK is added after bulk loading (see 002_primary_key.sql).
CREATE TABLE IF NOT EXISTS locations (
  object_id  integer          NOT NULL,
  latitude   double precision NOT NULL CHECK (latitude  BETWEEN  -90 AND  90),
  longitude  double precision NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  ts         timestamptz      NOT NULL
);