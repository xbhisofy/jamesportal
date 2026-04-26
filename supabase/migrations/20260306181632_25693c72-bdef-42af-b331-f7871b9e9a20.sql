-- Ensure one enrollment per user-course
CREATE UNIQUE INDEX IF NOT EXISTS enrollments_user_course_unique
ON public.enrollments (user_id, course_id);

-- Auto-create enrollment when payment request becomes approved
CREATE OR REPLACE FUNCTION public.handle_payment_request_approval()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  IF NEW.status = 'approved' AND (TG_OP = 'INSERT' OR OLD.status IS DISTINCT FROM NEW.status) THEN
    INSERT INTO public.enrollments (user_id, course_id)
    VALUES (NEW.user_id, NEW.course_id)
    ON CONFLICT (user_id, course_id) DO NOTHING;
  END IF;

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_payment_request_approved ON public.payment_requests;

CREATE TRIGGER trg_payment_request_approved
AFTER INSERT OR UPDATE OF status ON public.payment_requests
FOR EACH ROW
EXECUTE FUNCTION public.handle_payment_request_approval();

-- Backfill any already-approved requests missing enrollment
INSERT INTO public.enrollments (user_id, course_id)
SELECT pr.user_id, pr.course_id
FROM public.payment_requests pr
LEFT JOIN public.enrollments e
  ON e.user_id = pr.user_id
 AND e.course_id = pr.course_id
WHERE pr.status = 'approved'
  AND e.id IS NULL
ON CONFLICT (user_id, course_id) DO NOTHING;