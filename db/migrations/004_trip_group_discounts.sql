CREATE TABLE IF NOT EXISTS trip_group_discounts (
  trip_slug text NOT NULL,
  min_travellers integer NOT NULL CHECK (min_travellers >= 2),
  percent numeric(5, 2) NOT NULL CHECK (percent > 0 AND percent <= 90),
  PRIMARY KEY (trip_slug, min_travellers)
)
