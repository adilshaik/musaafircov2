-- Trips move from a mock file to the database. Prices are whole rupees,
-- matching Trip.basePrice. Terms are an ordered jsonb array of clause strings
-- copied from a template when the trip is saved, so editing a template never
-- changes an existing trip. bookings.trip_slug stays plain text on purpose.

CREATE TABLE IF NOT EXISTS terms_templates (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL UNIQUE,
  clauses jsonb NOT NULL DEFAULT '[]'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  created_by uuid REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE IF NOT EXISTS trips (
  slug text PRIMARY KEY,
  title text NOT NULL,
  type text NOT NULL CHECK (type IN ('trek', 'weekend', 'backpacking', 'roadtrip')),
  region text NOT NULL,
  location text NOT NULL,
  duration_days int NOT NULL CHECK (duration_days >= 1),
  base_price bigint NOT NULL CHECK (base_price > 0),
  difficulty text NOT NULL CHECK (difficulty IN ('easy', 'moderate', 'challenging', 'tough')),
  summary text NOT NULL DEFAULT '',
  hero_image text NOT NULL DEFAULT '',
  gallery jsonb NOT NULL DEFAULT '[]'::jsonb,
  itinerary jsonb NOT NULL DEFAULT '[]'::jsonb,
  inclusions jsonb NOT NULL DEFAULT '[]'::jsonb,
  exclusions jsonb NOT NULL DEFAULT '[]'::jsonb,
  things_to_carry jsonb NOT NULL DEFAULT '[]'::jsonb,
  safety_notes jsonb NOT NULL DEFAULT '[]'::jsonb,
  faqs jsonb NOT NULL DEFAULT '[]'::jsonb,
  featured boolean NOT NULL DEFAULT false,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'published')),
  gst_percent numeric(5, 2) NOT NULL DEFAULT 5 CHECK (gst_percent >= 0 AND gst_percent <= 100),
  terms jsonb NOT NULL DEFAULT '[]'::jsonb,
  terms_template_id uuid REFERENCES terms_templates(id) ON DELETE SET NULL,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS trip_departures (
  trip_slug text NOT NULL REFERENCES trips(slug) ON DELETE CASCADE,
  id text NOT NULL,
  start_date date NOT NULL,
  end_date date NOT NULL,
  slots_total int NOT NULL CHECK (slots_total >= 1),
  price_override bigint CHECK (price_override IS NULL OR price_override > 0),
  sort_order int NOT NULL DEFAULT 0,
  PRIMARY KEY (trip_slug, id),
  CHECK (start_date <= end_date)
);

CREATE INDEX IF NOT EXISTS trips_status_idx ON trips (status);
