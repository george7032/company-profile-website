CREATE TABLE public.contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL CHECK (char_length(btrim(name)) BETWEEN 2 AND 100),
  email text NOT NULL CHECK (char_length(btrim(email)) BETWEEN 3 AND 254),
  organization text NOT NULL DEFAULT '' CHECK (char_length(organization) <= 120),
  phone text NOT NULL DEFAULT '' CHECK (char_length(phone) <= 32),
  topic text NOT NULL CHECK (topic IN ('Management system', 'Website', 'Data and reporting', 'Networking', 'AI agents', 'Other')),
  message text NOT NULL CHECK (char_length(btrim(message)) BETWEEN 10 AND 2000),
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT INSERT ON public.contact_submissions TO anon;
GRANT ALL ON public.contact_submissions TO service_role;
ALTER TABLE public.contact_submissions ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Visitors can submit contact requests"
  ON public.contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);