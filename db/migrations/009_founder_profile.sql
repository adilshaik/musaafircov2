-- Single-row founder profile shown on the About page, edited by admins.
-- Images are stored as URLs. gallery is an array of objects with url and caption.
-- The seeded row is generic DRAFT copy for the owner to replace.

CREATE TABLE IF NOT EXISTS founder_profile (
  id smallint PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  name text NOT NULL,
  title text NOT NULL,
  bio text NOT NULL DEFAULT '',
  likes jsonb NOT NULL DEFAULT '[]',
  photo_url text NOT NULL DEFAULT '',
  gallery jsonb NOT NULL DEFAULT '[]',
  updated_at timestamptz NOT NULL DEFAULT now(),
  updated_by uuid REFERENCES users(id) ON DELETE SET NULL
);

INSERT INTO founder_profile (id, name, title, bio, likes, photo_url, gallery)
VALUES (
  1,
  'Mr. Singh',
  'Founder & Trip Lead',
  'I started MusaafirCo because I wanted trips that felt the way travel should. Small groups, honest planning and no rush. Every trip is planned with the same care I would want for my own friends and family.

Safety and comfort come first, and we keep our costs honest so more people can get out and see the country. I am usually on the road with the group, so come and say hello.',
  '["Sunrise on a quiet trail","Chai at a roadside dhaba","Small groups and long conversations","Mountains in the shoulder season","Taking photographs on the road"]'::jsonb,
  '',
  '[]'::jsonb
)
ON CONFLICT (id) DO NOTHING;
