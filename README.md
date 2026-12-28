# Smart Course Routine Generator

Pick the course sections you could take, and get every weekly class schedule in which no two classes overlap.

Built with Next.js 16 (App Router), React 19 and MySQL.

## Features

- **Choose by section:** select one or more sections per course. Sections that may clash with your selection are marked, and a preview shows the week so far.
- **Choose by teacher:** select your favourite teachers instead, and all of their sections are used.
- **Every valid schedule:** a backtracking scheduler tries one section per course and drops a branch as soon as two classes overlap.
- **Best first:** schedules that end earliest in the day come first. If two end at the same time, the one with fewer days wins.

## Getting started

You need Node.js 20.9 or later and a MySQL or MariaDB server (XAMPP works).

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create the database and import the tables, then the courses:

   ```bash
   mysql -u root -p -e "CREATE DATABASE smart_routine"
   mysql -u root -p smart_routine < schema.sql
   mysql -u root -p smart_routine < real_data.sql
   ```

   `real_data.sql` deletes the courses, teachers and sections that are already in the tables.

3. Create `.env.local` if your database doesn't use the defaults:

   | Variable | Default | |
   |---|---|---|
   | `DB_HOST` | `localhost` | |
   | `DB_PORT` | `3306` | |
   | `DB_USER` | `root` | |
   | `DB_PASSWORD` | empty | |
   | `DB_NAME` | `smart_routine` | |
   | `DB_SSL` | off | Set to `true` for a cloud database. The certificate isn't verified. |

4. Start the app and open <http://localhost:3000>:

   ```bash
   npm run dev
   ```

## API

| Route | |
|---|---|
| `GET /api/courses` | All courses with their sections, teachers, times and rooms |
| `POST /api/generate` | The schedules for the chosen sections, best first |

`POST /api/generate` takes the section names for each course id:

```json
{ "selections": { "1": ["A", "B"], "2": ["A"] } }
```

## Project structure

| Path | |
|---|---|
| `lib/scheduler.js` | The scheduler |
| `lib/db.js` | The MySQL connection |
| `app/api/` | The API routes |
| `app/page.js`, `app/teachers/`, `app/routines/` | The section, teacher and result pages |
| `schema.sql`, `real_data.sql` | The tables and the course data |
