-- Photos the admin sets for department tiles on the home page.
-- A department without a row shows its default artwork.

CREATE TABLE department_images (
  department text PRIMARY KEY,
  image jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);
