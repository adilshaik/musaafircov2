-- One review per booking, written after the departure has ended.
-- trip_slug stays plain text like bookings.trip_slug so reviews outlive a deleted trip.

CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL UNIQUE REFERENCES bookings(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  trip_slug text NOT NULL,
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  body text CHECK (body IS NULL OR char_length(body) <= 1000),
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS reviews_trip_slug_idx ON reviews (trip_slug);

CREATE INDEX IF NOT EXISTS reviews_rating_idx ON reviews (rating);
