
CREATE TABLE public.youtube_videos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  youtube_id text NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.youtube_videos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "YouTube videos viewable by everyone" ON public.youtube_videos FOR SELECT USING (true);
CREATE POLICY "Only admins can insert youtube_videos" ON public.youtube_videos FOR INSERT WITH CHECK (has_role(auth.uid(), 'admin'));
CREATE POLICY "Only admins can update youtube_videos" ON public.youtube_videos FOR UPDATE USING (has_role(auth.uid(), 'admin'));
CREATE POLICY "Only admins can delete youtube_videos" ON public.youtube_videos FOR DELETE USING (has_role(auth.uid(), 'admin'));
