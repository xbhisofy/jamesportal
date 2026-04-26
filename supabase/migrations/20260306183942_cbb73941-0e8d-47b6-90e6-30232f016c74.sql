
-- Fix payment_requests INSERT: only authenticated users can insert their own
DROP POLICY IF EXISTS "Users can insert own requests" ON public.payment_requests;
CREATE POLICY "Users can insert own requests"
ON public.payment_requests FOR INSERT TO authenticated
WITH CHECK (auth.uid() = user_id);

-- Fix enrollments INSERT/UPDATE/DELETE: restrict to authenticated admins only
DROP POLICY IF EXISTS "Admins can insert enrollments" ON public.enrollments;
CREATE POLICY "Admins can insert enrollments"
ON public.enrollments FOR INSERT TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can update enrollments" ON public.enrollments;
CREATE POLICY "Admins can update enrollments"
ON public.enrollments FOR UPDATE TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role));

DROP POLICY IF EXISTS "Admins can delete enrollments" ON public.enrollments;
CREATE POLICY "Admins can delete enrollments"
ON public.enrollments FOR DELETE TO authenticated
USING (public.has_role(auth.uid(), 'admin'::app_role));
