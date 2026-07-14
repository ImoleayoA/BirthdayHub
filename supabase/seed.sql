-- Optional: sample data for local testing / demos.
-- Run after schema.sql. The year in `birthday` doesn't matter for display --
-- the app always celebrates the month/day, every year.

insert into public.birthdays (name, birthday, department, photo_url) values
  ('Pastor Oluyimika Martins Awe', '1975-07-14', 'Pastoral Team', null),
  ('Grace Adeyemi', '1990-07-15', 'Choir', null),
  ('Emmanuel Okafor', '1988-07-16', 'Ushering', null),
  ('Blessing Nwosu', '1995-07-20', 'Choir', null),
  ('Samuel Eze', '1982-08-02', 'Media Team', null),
  ('Faith Johnson', '1999-08-10', 'Youth Ministry', null),
  ('Deacon Peter Ibe', '1965-09-01', 'Pastoral Team', null),
  ('Ruth Balogun', '1993-12-25', 'Children''s Ministry', null);
