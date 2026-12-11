DROP POLICY IF EXISTS "diary_entries public read" ON public.diary_entries;

DROP POLICY IF EXISTS "portfolio-media public read" ON storage.objects;

CREATE POLICY "portfolio-media owner or admin read"
  ON storage.objects
  FOR SELECT
  TO authenticated
  USING (
    bucket_id = 'portfolio-media'
    AND (
      owner_id = (select auth.uid()::text)
      OR (select public.has_role((select auth.uid()), 'admin'::public.app_role))
    )
  );