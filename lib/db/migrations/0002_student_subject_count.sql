-- Students can be signed up for 1 or 2 subjects at once (most centers run
-- subjects in 30-min blocks; a 2-subject student runs a back-to-back 60-min
-- session). Drives the Today page timer length: see sessionLengthMs in
-- app/tenant/today/types.ts.
--
-- Additive, NOT NULL with a default, so it is safe to apply to a live
-- database — every existing student defaults to 1 subject (today's behavior).

ALTER TABLE public.students
  ADD COLUMN IF NOT EXISTS subject_count integer NOT NULL DEFAULT 1;

ALTER TABLE public.students
  ADD CONSTRAINT students_subject_count_check
  CHECK (subject_count >= 1 AND subject_count <= 2);
