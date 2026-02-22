-- ============================================================
-- Smart Course Routine Generator — Real Data
-- Run this in phpMyAdmin after importing schema.sql
-- ============================================================

USE smart_routine;

-- ── Clear existing sample data (child table first!) ────────
DELETE FROM class_sections;
DELETE FROM courses;
DELETE FROM teachers;

-- Reset auto-increment counters
ALTER TABLE class_sections AUTO_INCREMENT = 1;
ALTER TABLE courses        AUTO_INCREMENT = 1;
ALTER TABLE teachers       AUTO_INCREMENT = 1;

-- ── Courses ────────────────────────────────────────────────
INSERT INTO courses (course_id, course_name) VALUES
  (1, 'Web Programming'),
  (2, 'Software Engineering'),
  (3, 'Software Engineering Laboratory'),
  (4, 'Computer Networks'),
  (5, 'Computer Networks Laboratory'),
  (6, 'Society, Environment and Engineering Ethics'),
  (7, 'Artificial Intelligence'),
  (8, 'Artificial Intelligence Laboratory');

-- ── Teachers ───────────────────────────────────────────────
INSERT INTO teachers (teacher_id, teacher_name) VALUES
  -- Web Programming teachers
  (1,  'Md. Shadman Aadeeb'),
  (2,  'Rafid Nahiyan Farabi'),
  (3,  'Mahmudul Hasan'),
  (4,  'Sayem Shahad'),
  (5,  'Nahid Hossain'),
  (6,  'Sabah Ahmed'),
  (7,  'Pranta Biswas'),
  (8,  'Tasmia Binte Sogir'),
  (9,  'Asif Abrar'),
  -- Software Engineering teachers
  (10, 'Syed Abu Ammar Muhammad Zarif'),
  (11, 'Samin Sharaf Somik'),
  (12, 'Sajid Ahmed Chowdhury'),
  (13, 'Md. Benzir Ahmed'),
  (14, 'S M Jishanul Islam'),
  (15, 'Md. Muhaiminul Islam Nafi'),
  (16, 'TBA'),
  -- Software Engineering Laboratory teachers
  (17, 'Saifullah Mahbub'),
  (18, 'Sajjad Ahmed'),
  (19, 'Abrar Mahmud'),
  (20, 'Sabber Ahmed'),
  -- Computer Networks teachers
  (21, 'Al-Sakib Khan Pathan'),
  (22, 'Muhammad Nomani Kabir'),
  (23, 'Abdullah Ibne Masud Mahi'),
  (24, 'Md. Muhyminul Haque'),
  (25, 'Abu Bakar Fahad'),
  (26, 'A.K.M. Muzahidul Islam'),
  (27, 'Mohammad Mamun Elahi'),
  -- Computer Networks Laboratory teachers
  (28, 'Tahia Hossain'),
  (29, 'Md. Enamul Haque'),
  -- Society, Environment and Engineering Ethics teachers
  (30, 'Md. Minhajul Islam'),
  (31, 'Nazmun Nahar Showmi'),
  (32, 'Salma Begum'),
  (33, 'Nabila Sultana'),
  (34, 'Oliver Tirtho Sarkar'),
  (35, 'Mallika Datta'),
  (36, 'Taniah Mahmuda Tinni'),
  -- Artificial Intelligence teachers
  (37, 'Nahid Ferdous Aurna'),
  (38, 'Shihab Ahmed'),
  (39, 'Shekh. Md. Saifur Rahman'),
  (40, 'A.H.M. Osama Haque'),
  (41, 'Fairoz Anika'),
  -- Artificial Intelligence Laboratory teachers
  (42, 'Sahid Hossain Mustakim'),
  (43, 'Md. Tanvir Raihan'),
  (44, 'Siana Rizwan'),
  (45, 'Khandokar Md. Rahat Hossain'),
  (46, 'Raiyan Janik Monir'),
  (47, 'Jerin Hasan Priya');

-- ── Web Programming — Class Sections ──────────────────────
-- course_id=1, each row = one class slot
-- (Section + Day + Time + Room)
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  -- Saturday sections
  (1, 1, 'A', 'Saturday',  '08:30:00', '11:00:00', '626 - Computer Lab'),
  (1, 2, 'B', 'Saturday',  '11:11:00', '13:40:00', '926 - Computer Lab'),
  (1, 1, 'C', 'Saturday',  '14:00:00', '16:30:00', '826 - Computer Lab'),

  -- Sunday sections
  (1, 3, 'D', 'Sunday',    '08:30:00', '11:00:00', '727 - Computer Lab'),
  (1, 4, 'E', 'Sunday',    '11:11:00', '13:40:00', '926 - Computer Lab'),
  (1, 5, 'F', 'Sunday',    '14:00:00', '16:30:00', '426 - Computer Lab'),
  (1, 6, 'G', 'Sunday',    '08:30:00', '11:00:00', '826 - Computer Lab'),
  (1, 7, 'H', 'Sunday',    '11:11:00', '13:40:00', '927 - Computer Lab'),
  (1, 3, 'I', 'Sunday',    '14:00:00', '16:30:00', '423 - Computer Lab'),

  -- Tuesday sections
  (1, 1, 'J', 'Tuesday',   '08:30:00', '11:00:00', '532 - Computer Lab'),
  (1, 8, 'K', 'Tuesday',   '11:11:00', '13:40:00', '626 - Computer Lab'),
  (1, 8, 'L', 'Tuesday',   '14:00:00', '16:30:00', '426 - Computer Lab'),
  (1, 5, 'M', 'Tuesday',   '08:30:00', '11:10:00', '427 - Computer Lab'),
  (1, 2, 'N', 'Tuesday',   '11:11:00', '13:40:00', '826 - Computer Lab'),
  (1, 9, 'O', 'Tuesday',   '14:00:00', '16:30:00', '529 - Computer Lab'),
  (1, 7, 'P', 'Tuesday',   '11:11:00', '13:40:00', '827 - Computer Lab'),

  -- Wednesday sections
  (1, 3, 'Q', 'Wednesday', '08:30:00', '11:00:00', '532 - Computer Lab'),
  (1, 5, 'R', 'Wednesday', '11:11:00', '13:40:00', '426 - Computer Lab'),
  (1, 6, 'S', 'Wednesday', '14:00:00', '16:30:00', '627 - Computer Lab'),
  (1, 6, 'T', 'Wednesday', '08:30:00', '11:00:00', '826 - Computer Lab'),
  (1, 4, 'U', 'Wednesday', '11:11:00', '13:40:00', '927 - Computer Lab'),
  (1, 4, 'V', 'Wednesday', '14:00:00', '16:30:00', '422 - Computer Lab'),
  (1, 7, 'W', 'Wednesday', '11:11:00', '13:40:00', '627 - Computer Lab');

-- ── Software Engineering — Class Sections ─────────────────
-- course_id=2
-- Each section meets 2 days → 2 rows per section
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  -- Section A: Syed Abu Ammar Muhammad Zarif | Sat+Tue 08:30-09:50 | Room 401
  (2, 10, 'A', 'Saturday', '08:30:00', '09:50:00', '401'),
  (2, 10, 'A', 'Tuesday',  '08:30:00', '09:50:00', '401'),

  -- Section B: Samin Sharaf Somik | Sat+Tue 11:11-12:30 | Room 403
  (2, 11, 'B', 'Saturday', '11:11:00', '12:30:00', '403'),
  (2, 11, 'B', 'Tuesday',  '11:11:00', '12:30:00', '403'),

  -- Section C: Syed Abu Ammar Muhammad Zarif | Sat+Tue 12:31-13:50 | Room 325
  (2, 10, 'C', 'Saturday', '12:31:00', '13:50:00', '325'),
  (2, 10, 'C', 'Tuesday',  '12:31:00', '13:50:00', '325'),

  -- Section D: Samin Sharaf Somik | Sat+Tue 13:51-15:10 | Room 323
  (2, 11, 'D', 'Saturday', '13:51:00', '15:10:00', '323'),
  (2, 11, 'D', 'Tuesday',  '13:51:00', '15:10:00', '323'),

  -- Section E: Samin Sharaf Somik | Sun+Wed 08:30-09:50 | Room 324
  (2, 11, 'E', 'Sunday',    '08:30:00', '09:50:00', '324'),
  (2, 11, 'E', 'Wednesday', '08:30:00', '09:50:00', '324'),

  -- Section F: Sajid Ahmed Chowdhury | Sun+Wed 09:51-11:10 | Room 323
  (2, 12, 'F', 'Sunday',    '09:51:00', '11:10:00', '323'),
  (2, 12, 'F', 'Wednesday', '09:51:00', '11:10:00', '323'),

  -- Section G: Md. Benzir Ahmed | Sun+Wed 11:11-12:30 | Room 325
  (2, 13, 'G', 'Sunday',    '11:11:00', '12:30:00', '325'),
  (2, 13, 'G', 'Wednesday', '11:11:00', '12:30:00', '325'),

  -- Section H: TBA | Sun+Wed 12:31-13:50 | Room 324
  (2, 16, 'H', 'Sunday',    '12:31:00', '13:50:00', '324'),
  (2, 16, 'H', 'Wednesday', '12:31:00', '13:50:00', '324'),

  -- Section I: Md. Benzir Ahmed | Sun+Wed 13:51-15:10 | Room 401
  (2, 13, 'I', 'Sunday',    '13:51:00', '15:10:00', '401'),
  (2, 13, 'I', 'Wednesday', '13:51:00', '15:10:00', '401'),

  -- Section J: S M Jishanul Islam | Sun+Wed 15:11-16:30 | Room 404
  (2, 14, 'J', 'Sunday',    '15:11:00', '16:30:00', '404'),
  (2, 14, 'J', 'Wednesday', '15:11:00', '16:30:00', '404'),

  -- Section K: Md. Muhaiminul Islam Nafi | Sat+Tue 09:51-11:10 | Room 401
  (2, 15, 'K', 'Saturday', '09:51:00', '11:10:00', '401'),
  (2, 15, 'K', 'Tuesday',  '09:51:00', '11:10:00', '401');

-- ── Software Engineering Laboratory — Class Sections ────────
-- course_id=3, single-day sections
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  (3, 16, 'A', 'Saturday',  '08:30:00', '11:00:00', '528 - Computer Lab'),
  (3, 17, 'B', 'Saturday',  '11:11:00', '13:40:00', '532 - Computer Lab'),
  (3, 15, 'C', 'Saturday',  '14:00:00', '16:30:00', '529 - Computer Lab'),
  (3, 12, 'D', 'Saturday',  '11:11:00', '13:40:00', '626 - Computer Lab'),
  (3, 10, 'E', 'Sunday',    '08:30:00', '11:00:00', '426 - Computer Lab'),
  (3, 18, 'F', 'Sunday',    '11:11:00', '13:40:00', '532 - Computer Lab'),
  (3, 11, 'G', 'Sunday',    '14:00:00', '16:30:00', '530 - Computer Lab'),
  (3, 19, 'H', 'Sunday',    '08:30:00', '11:00:00', '427 - Computer Lab'),
  (3, 20, 'I', 'Tuesday',   '08:30:00', '11:00:00', '529 - Computer Lab'),
  (3, 12, 'J', 'Tuesday',   '11:11:00', '13:40:00', '522 - Computer Lab'),
  (3, 16, 'K', 'Tuesday',   '14:00:00', '16:30:00', '528 - Computer Lab'),
  (3, 19, 'M', 'Wednesday', '08:30:00', '11:00:00', '522 - Computer Lab'),
  (3, 16, 'N', 'Wednesday', '11:11:00', '13:40:00', '529 - Computer Lab'),
  (3, 11, 'O', 'Wednesday', '14:00:00', '16:30:00', '529 - Computer Lab');

-- ── Computer Networks — Class Sections ──────────────────────
-- course_id=4, each section meets 2 days → 2 rows per section
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  -- Section A: Al-Sakib Khan Pathan | Sat+Tue 08:30-09:50 | Room 403
  (4, 21, 'A', 'Saturday', '08:30:00', '09:50:00', '403'),
  (4, 21, 'A', 'Tuesday',  '08:30:00', '09:50:00', '403'),

  -- Section B: Muhammad Nomani Kabir | Sat+Tue 09:51-11:10 | Room 403
  (4, 22, 'B', 'Saturday', '09:51:00', '11:10:00', '403'),
  (4, 22, 'B', 'Tuesday',  '09:51:00', '11:10:00', '403'),

  -- Section C: Al-Sakib Khan Pathan | Sat+Tue 11:11-12:30 | Room 407
  (4, 21, 'C', 'Saturday', '11:11:00', '12:30:00', '407'),
  (4, 21, 'C', 'Tuesday',  '11:11:00', '12:30:00', '407'),

  -- Section D: Abdullah Ibne Masud Mahi | Sat+Tue 12:31-13:50 | Room 403
  (4, 23, 'D', 'Saturday', '12:31:00', '13:50:00', '403'),
  (4, 23, 'D', 'Tuesday',  '12:31:00', '13:50:00', '403'),

  -- Section E: Abdullah Ibne Masud Mahi | Sat+Tue 13:51-15:10 | Room 401
  (4, 23, 'E', 'Saturday', '13:51:00', '15:10:00', '401'),
  (4, 23, 'E', 'Tuesday',  '13:51:00', '15:10:00', '401'),

  -- Section F: Md. Muhyminul Haque | Sun+Wed 08:30-09:50 | Room 402
  (4, 24, 'F', 'Sunday',    '08:30:00', '09:50:00', '402'),
  (4, 24, 'F', 'Wednesday', '08:30:00', '09:50:00', '402'),

  -- Section G: Abu Bakar Fahad | Sun+Wed 09:51-11:10 | Room 325
  (4, 25, 'G', 'Sunday',    '09:51:00', '11:10:00', '325'),
  (4, 25, 'G', 'Wednesday', '09:51:00', '11:10:00', '325'),

  -- Section H: A.K.M. Muzahidul Islam | Sun+Wed 11:11-12:30 | Room 403
  (4, 26, 'H', 'Sunday',    '11:11:00', '12:30:00', '403'),
  (4, 26, 'H', 'Wednesday', '11:11:00', '12:30:00', '403'),

  -- Section I: Abdullah Ibne Masud Mahi | Sun+Wed 12:31-13:50 | Room 401
  (4, 23, 'I', 'Sunday',    '12:31:00', '13:50:00', '401'),
  (4, 23, 'I', 'Wednesday', '12:31:00', '13:50:00', '401'),

  -- Section J: Mohammad Mamun Elahi | Sun+Wed 13:51-15:10 | Room 403
  (4, 27, 'J', 'Sunday',    '13:51:00', '15:10:00', '403'),
  (4, 27, 'J', 'Wednesday', '13:51:00', '15:10:00', '403'),

  -- Section K: Mohammad Mamun Elahi | Sun+Wed 15:11-16:30 | Room 408
  (4, 27, 'K', 'Sunday',    '15:11:00', '16:30:00', '408'),
  (4, 27, 'K', 'Wednesday', '15:11:00', '16:30:00', '408');

-- ── Computer Networks Laboratory — Class Sections ────────────
-- course_id=5, single-day sections
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  (5, 23, 'A', 'Sunday',    '08:30:00', '11:00:00', '523 - Computer Lab'),
  (5, 25, 'B', 'Sunday',    '11:11:00', '13:40:00', '626 - Computer Lab'),
  (5, 24, 'C', 'Sunday',    '14:00:00', '16:30:00', '626 - Computer Lab'),
  (5, 28, 'D', 'Sunday',    '08:30:00', '11:00:00', '528 - Computer Lab'),
  (5, 25, 'E', 'Tuesday',   '08:30:00', '11:00:00', '626 - Computer Lab'),
  (5, 28, 'F', 'Tuesday',   '11:11:00', '13:40:00', '528 - Computer Lab'),
  (5, 25, 'G', 'Tuesday',   '14:00:00', '16:30:00', '626 - Computer Lab'),
  (5, 29, 'H', 'Tuesday',   '11:11:00', '13:40:00', '529 - Computer Lab'),
  (5, 23, 'I', 'Wednesday', '08:30:00', '11:00:00', '529 - Computer Lab'),
  (5, 24, 'J', 'Wednesday', '11:11:00', '13:40:00', '532 - Computer Lab'),
  (5, 25, 'K', 'Wednesday', '14:00:00', '16:30:00', '626 - Computer Lab'),
  (5, 28, 'L', 'Wednesday', '08:30:00', '11:00:00', '530 - Computer Lab');

-- ── Society, Environment and Engineering Ethics — Class Sections ──
-- course_id=6, each section meets 2 days → 2 rows per section
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  (6, 30, 'A', 'Saturday', '08:30:00', '09:50:00', '725'),
  (6, 30, 'A', 'Tuesday',  '08:30:00', '09:50:00', '725'),

  (6, 31, 'B', 'Saturday', '09:51:00', '11:10:00', '406'),
  (6, 31, 'B', 'Tuesday',  '09:51:00', '11:10:00', '406'),

  (6, 30, 'C', 'Saturday', '11:11:00', '12:30:00', '724'),
  (6, 30, 'C', 'Tuesday',  '11:11:00', '12:30:00', '724'),

  (6, 31, 'D', 'Saturday', '12:31:00', '13:50:00', '729'),
  (6, 31, 'D', 'Tuesday',  '12:31:00', '13:50:00', '729'),

  (6, 16, 'E', 'Saturday', '13:51:00', '15:10:00', '801'),
  (6, 16, 'E', 'Tuesday',  '13:51:00', '15:10:00', '801'),

  (6, 32, 'F', 'Sunday',    '08:30:00', '09:50:00', '728'),
  (6, 32, 'F', 'Wednesday', '08:30:00', '09:50:00', '728'),

  (6, 33, 'G', 'Sunday',    '09:51:00', '11:10:00', '405'),
  (6, 33, 'G', 'Wednesday', '09:51:00', '11:10:00', '405'),

  (6, 34, 'H', 'Sunday',    '11:11:00', '12:30:00', '725'),
  (6, 34, 'H', 'Wednesday', '11:11:00', '12:30:00', '725'),

  (6, 32, 'I', 'Sunday',    '12:31:00', '13:50:00', '707'),
  (6, 32, 'I', 'Wednesday', '12:31:00', '13:50:00', '707'),

  (6, 35, 'J', 'Sunday',    '13:51:00', '15:10:00', '728'),
  (6, 35, 'J', 'Wednesday', '13:51:00', '15:10:00', '728'),

  (6, 36, 'K', 'Sunday',    '15:11:00', '16:30:00', '728'),
  (6, 36, 'K', 'Wednesday', '15:11:00', '16:30:00', '728');

-- ── Artificial Intelligence — Class Sections ───────────────
-- course_id=7 | SAT+TUE or SUN+WED pairs
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  -- Saturday+Tuesday sections
  (7, 37, 'A', 'Saturday',  '08:30:00', '09:50:00', '404'),
  (7, 37, 'A', 'Tuesday',   '08:30:00', '09:50:00', '404'),

  (7, 38, 'B', 'Saturday',  '09:51:00', '11:10:00', '404'),
  (7, 38, 'B', 'Tuesday',   '09:51:00', '11:10:00', '404'),

  (7, 39, 'C', 'Saturday',  '08:30:00', '09:50:00', '407'),
  (7, 39, 'C', 'Tuesday',   '08:30:00', '09:50:00', '407'),

  (7, 37, 'D', 'Saturday',  '11:11:00', '12:30:00', '425'),
  (7, 37, 'D', 'Tuesday',   '11:11:00', '12:30:00', '425'),

  (7, 40, 'E', 'Saturday',  '13:51:00', '15:10:00', '402'),
  (7, 40, 'E', 'Tuesday',   '13:51:00', '15:10:00', '402'),

  -- Sunday+Wednesday sections
  (7, 37, 'F', 'Sunday',    '15:11:00', '16:30:00', '409'),
  (7, 37, 'F', 'Wednesday', '15:11:00', '16:30:00', '409'),

  (7, 41, 'G', 'Sunday',    '12:31:00', '13:50:00', '402'),
  (7, 41, 'G', 'Wednesday', '12:31:00', '13:50:00', '402'),

  (7, 37, 'H', 'Sunday',    '13:51:00', '15:10:00', '404'),
  (7, 37, 'H', 'Wednesday', '13:51:00', '15:10:00', '404'),

  (7, 39, 'I', 'Sunday',    '08:30:00', '09:50:00', '403'),
  (7, 39, 'I', 'Wednesday', '08:30:00', '09:50:00', '403'),

  (7, 41, 'J', 'Sunday',    '09:51:00', '11:10:00', '401'),
  (7, 41, 'J', 'Wednesday', '09:51:00', '11:10:00', '401');

-- ── Artificial Intelligence Laboratory — Class Sections ──────
-- course_id=8 | single-day lab slots (3-hour each)
INSERT INTO class_sections (course_id, teacher_id, section_name, day, start_time, end_time, room) VALUES
  -- Saturday sections
  (8, 16, 'A', 'Saturday',  '08:30:00', '11:00:00', '727 - Computer Lab'),
  (8, 42, 'B', 'Saturday',  '11:11:00', '13:40:00', '827 - Computer Lab'),
  (8, 43, 'C', 'Saturday',  '14:00:00', '16:30:00', '727 - Computer Lab'),

  -- Sunday sections
  (8, 44, 'D', 'Sunday',    '08:30:00', '11:00:00', '529 - Computer Lab'),
  (8, 47, 'M', 'Sunday',    '08:30:00', '11:00:00', '530 - Computer Lab'),
  (8, 40, 'E', 'Sunday',    '11:11:00', '13:40:00', '727 - Computer Lab'),
  (8, 45, 'F', 'Sunday',    '14:00:00', '16:30:00', '727 - Computer Lab'),

  -- Tuesday sections
  (8, 41, 'G', 'Tuesday',   '08:30:00', '11:00:00', '727 - Computer Lab'),
  (8, 16, 'H', 'Tuesday',   '11:11:00', '13:40:00', '530 - Computer Lab'),
  (8, 43, 'I', 'Tuesday',   '14:00:00', '16:30:00', '827 - Computer Lab'),

  -- Wednesday sections
  (8, 46, 'J', 'Wednesday', '08:30:00', '11:00:00', '626 - Computer Lab'),
  (8, 45, 'K', 'Wednesday', '11:11:00', '13:40:00', '626 - Computer Lab'),
  (8, 46, 'L', 'Wednesday', '14:00:00', '16:30:00', '727 - Computer Lab');

-- ── Verify ─────────────────────────────────────────────────
SELECT 'Courses:'  AS '', COUNT(*) AS total FROM courses;
SELECT 'Teachers:' AS '', COUNT(*) AS total FROM teachers;
SELECT 'Sections:' AS '', COUNT(*) AS total FROM class_sections;
