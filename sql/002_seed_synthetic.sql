-- ============================================================================
-- SYNTHETIC seed data for the public / portfolio demo instance.
-- Every name, house number, and constituency below is fictional and was
-- generated for demo purposes — it does not reference any real elector.
-- Do NOT replace this file's contents with real family records if this
-- Supabase project is (or might become) publicly reachable.
-- ============================================================================

insert into public.voter_archive_2002
  (elector_name, relative_name, age, house_no, polling_part_no, assembly_constituency_2002, locality)
values
  -- Choudhary / Chowdhary / Chaudhari cluster — same house, three spellings
  ('Ramesh Choudhary',   'Suresh Choudhary',  47, '12-A', 34, 'Karol Bagh',   'Dev Nagar'),
  ('Ramesh Chowdhary',   'Suresh Chowdhary',  47, '12-A', 34, 'Karol Bagh',   'Dev Nagar'),
  ('Ramesh Chaudhari',   'Suresh Chaudhari',  47, '12-A', 34, 'Karol Bagh',   'Dev Nagar'),

  -- Abhishek / Abhisek / Abishek cluster
  ('Abhishek Sharma',    'Vinod Sharma',      29, '45',   12, 'Rohini',       'Sector 7'),
  ('Abhisek Sharma',     'Vinod Sharma',      29, '45',   12, 'Rohini',       'Sector 7'),
  ('Abishek Verma',      'Rajendra Verma',    31, '67-B', 19, 'Rohini',       'Sector 9'),

  -- Kaur / Kour phonetic variant
  ('Manjeet Kaur',       'Baldev Singh',      54, '3',    41, 'Patel Nagar',  'West Patel Nagar'),
  ('Manjit Kour',        'Baldev Singh',      54, '3',    41, 'Patel Nagar',  'West Patel Nagar'),

  -- Mukherjee / Mukharjee / Mukherji
  ('Ashok Mukherjee',    'Prabhat Mukherjee', 61, '221',  8,  'Chandni Chowk','Kucha Pati Ram'),
  ('Ashok Mukharjee',    'Prabhat Mukherjee', 61, '221',  8,  'Chandni Chowk','Kucha Pati Ram'),
  ('Ashok Mukherji',     'Prabhat Mukherjee', 61, '221',  8,  'Chandni Chowk','Kucha Pati Ram'),

  -- Iyer / Ayer
  ('Lakshmi Iyer',       'Krishnan Iyer',     38, '14-C', 27, 'Lajpat Nagar', 'Lajpat Nagar III'),
  ('Lakshmi Ayer',       'Krishnan Iyer',     38, '14-C', 27, 'Lajpat Nagar', 'Lajpat Nagar III'),

  -- Bhattacharya / Bhattacharjee (different surnames, same household, for
  -- household-anchoring search testing)
  ('Nilesh Bhattacharya','Arun Bhattacharya', 42, '9-B',  15, 'Greater Kailash', 'GK Part 1'),
  ('Priya Bhattacharjee','Arun Bhattacharya', 39, '9-B',  15, 'Greater Kailash', 'GK Part 1'),

  -- A clean, no-typo control record
  ('Deepak Kumar',       'Om Prakash',        50, '78',   22, 'Model Town',   'Model Town II');
