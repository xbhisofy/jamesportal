-- Create storage bucket for PDFs and course materials
INSERT INTO storage.buckets (id, name, public) VALUES ('course-materials', 'course-materials', true);

-- Allow anyone to view course materials
CREATE POLICY "Anyone can view course materials"
ON storage.objects FOR SELECT
USING (bucket_id = 'course-materials');

-- Allow authenticated users to upload course materials
CREATE POLICY "Authenticated users can upload course materials"
ON storage.objects FOR INSERT
WITH CHECK (bucket_id = 'course-materials' AND auth.role() = 'authenticated');

-- Allow authenticated users to update their uploads
CREATE POLICY "Authenticated users can update course materials"
ON storage.objects FOR UPDATE
USING (bucket_id = 'course-materials' AND auth.role() = 'authenticated');

-- Allow authenticated users to delete course materials
CREATE POLICY "Authenticated users can delete course materials"
ON storage.objects FOR DELETE
USING (bucket_id = 'course-materials' AND auth.role() = 'authenticated');

-- Add pdf_url column to courses table
ALTER TABLE public.courses ADD COLUMN pdf_url text;

-- Add pdf_url column to live_classes table for class materials
ALTER TABLE public.live_classes ADD COLUMN pdf_url text;
