-- Replaces the old request-style bookings table. All money columns are bigint paise (1/100 rupee).
DROP TABLE IF EXISTS bookings CASCADE;

CREATE TABLE saved_travellers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  label text NOT NULL,
  details jsonb NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX saved_travellers_user_id_idx ON saved_travellers (user_id);

CREATE TABLE bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  trip_slug text NOT NULL,
  departure_id text NOT NULL,
  travellers_count integer NOT NULL CHECK (travellers_count BETWEEN 1 AND 12),
  status text NOT NULL DEFAULT 'pending_payment' CHECK (
    status IN ('pending_payment', 'payment_submitted', 'confirmed', 'rejected', 'cancelled')
  ),
  unit_price bigint NOT NULL CHECK (unit_price >= 0),
  discount_percent numeric(5, 2) NOT NULL DEFAULT 0 CHECK (discount_percent >= 0 AND discount_percent <= 90),
  subtotal bigint NOT NULL CHECK (subtotal >= 0),
  discount_amount bigint NOT NULL DEFAULT 0 CHECK (discount_amount >= 0),
  gst_percent numeric(5, 2) NOT NULL DEFAULT 0 CHECK (gst_percent >= 0),
  gst_amount bigint NOT NULL DEFAULT 0 CHECK (gst_amount >= 0),
  total_amount bigint NOT NULL CHECK (total_amount >= 0),
  trip_answers jsonb NOT NULL DEFAULT '{}'::jsonb,
  terms_accepted_at timestamptz NOT NULL,
  transaction_id text,
  payment_submitted_at timestamptz,
  reviewed_at timestamptz,
  reviewed_by uuid REFERENCES users(id) ON DELETE SET NULL,
  admin_note text,
  created_at timestamptz NOT NULL DEFAULT now(),
  CHECK (discount_amount <= subtotal),
  CHECK (total_amount = subtotal - discount_amount + gst_amount)
);

CREATE INDEX bookings_user_id_idx ON bookings (user_id);
CREATE INDEX bookings_trip_departure_status_idx ON bookings (trip_slug, departure_id, status);
CREATE UNIQUE INDEX bookings_transaction_id_key ON bookings (lower(transaction_id)) WHERE transaction_id IS NOT NULL AND status IN ('payment_submitted', 'confirmed');

CREATE TABLE booking_travellers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
  saved_traveller_id uuid REFERENCES saved_travellers(id) ON DELETE SET NULL,
  details jsonb NOT NULL,
  position integer NOT NULL CHECK (position >= 0),
  UNIQUE (booking_id, position)
);

CREATE INDEX booking_travellers_saved_traveller_idx ON booking_travellers (saved_traveller_id)
