-- Categories the admin adds from the back office. The original categories stay
-- defined in code (src/lib/catalog.ts); these are shown after them.
-- image: an uploaded photo {id, url, width, height} or NULL for the default artwork.

CREATE TABLE categories (
  department text NOT NULL,
  slug text NOT NULL,
  label text NOT NULL,
  grp text NOT NULL CHECK (grp IN ('Eastern', 'Western', 'Accessories')),
  image jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (department, slug)
);
