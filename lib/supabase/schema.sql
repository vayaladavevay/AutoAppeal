
-- AutoAppeal Supabase Schema
-- Designed for Zero-Retention Architecture (NO PHI STORAGE)

-- ENUMS
CREATE TYPE appeal_status AS ENUM ('draft', 'fax_queued', 'fax_sent', 'fax_failed');

-- TABLES
CREATE TABLE public.appeals (
    id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
    user_id uuid REFERENCES auth.users(id) ON DELETE CASCADE,
    claim_reference text NOT NULL, -- Payer Claim ID (Non-PHI)
    insurance_payer text NOT NULL, -- E.g. Aetna, BlueShield
    phaxio_id text, -- ID returned from Phaxio API
    status appeal_status DEFAULT 'draft' NOT NULL,
    created_at timestamp with time zone DEFAULT now() NOT NULL
);

-- RLS POLICIES
ALTER TABLE public.appeals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can only see their own appeals." 
ON public.appeals FOR SELECT 
USING (auth.uid() = user_id);

CREATE POLICY "Users can only insert their own appeals." 
ON public.appeals FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- NOTICE:
-- DO NOT ADD COLUMNS FOR: Patient Name, DOB, Appeal Text, or Uploaded Files.
-- HIPAA COMPLIANCE DEPENDS ON THIS SCHEMA REMAINING STATELESS REGARDING PHI.
