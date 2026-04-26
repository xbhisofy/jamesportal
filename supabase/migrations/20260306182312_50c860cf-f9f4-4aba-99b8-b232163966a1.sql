CREATE OR REPLACE FUNCTION public.sync_my_enrollments()
RETURNS integer
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  current_user_id uuid;
  inserted_count integer := 0;
BEGIN
  current_user_id := auth.uid();

  IF current_user_id IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  INSERT INTO public.enrollments (user_id, course_id)
  SELECT pr.user_id, pr.course_id
  FROM public.payment_requests pr
  WHERE pr.user_id = current_user_id
    AND pr.status = 'approved'
  ON CONFLICT (user_id, course_id) DO NOTHING;

  GET DIAGNOSTICS inserted_count = ROW_COUNT;
  RETURN inserted_count;
END;
$$;

GRANT EXECUTE ON FUNCTION public.sync_my_enrollments() TO authenticated;