-- ============================================
-- Luminary Learning Dashboard — Supabase Setup
-- Run this in Supabase SQL Editor
-- ============================================

-- Create courses table
CREATE TABLE IF NOT EXISTS public.courses (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title      TEXT NOT NULL,
  progress   INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
  icon_name  TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable Row Level Security
ALTER TABLE public.courses ENABLE ROW LEVEL SECURITY;

-- Allow public read access (no auth required for demo)
CREATE POLICY "Allow public read" ON public.courses
  FOR SELECT USING (true);

-- Seed 4 mock courses
INSERT INTO public.courses (title, progress, icon_name) VALUES
  ('Advanced TypeScript Patterns',         72, 'Code2'),
  ('System Design Fundamentals',           45, 'Layers'),
  ('Machine Learning with Python',         28, 'Brain'),
  ('Full-Stack React & Next.js',           90, 'Terminal')
ON CONFLICT DO NOTHING;

-- Verify
SELECT * FROM public.courses ORDER BY created_at;
