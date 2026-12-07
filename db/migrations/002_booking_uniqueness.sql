CREATE UNIQUE INDEX IF NOT EXISTS bookings_one_pending_per_departure_idx
  ON bookings (user_id, trip_slug, departure_id)
  WHERE status = 'pending';
