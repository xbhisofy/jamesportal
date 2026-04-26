
-- Add course_id to live_classes to link classes to courses
ALTER TABLE public.live_classes ADD COLUMN IF NOT EXISTS course_id uuid REFERENCES public.courses(id) ON DELETE SET NULL;
