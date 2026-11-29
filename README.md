# Little Bloom Kids Wellness

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.

## Run HopeHeart on your computer

You need three things installed first:

- **Node.js 22** (LTS) from https://nodejs.org
- **Git** from https://git-scm.com
- **A MySQL database**, either Docker Desktop (easiest) or MySQL 8 / MariaDB

### 1. Get the code

```
git clone https://github.com/ptadas22-lab/School.git
cd School
```

### 2. Install pnpm and the project packages

```
npm install -g pnpm@10.18.0
pnpm install
```

### 3. Start the database

**Option A, with Docker Desktop running:**

```
docker compose up -d
```

**Option B, with MySQL or MariaDB installed:** open the MySQL client (`mysql -u root -p`) and run:

```
CREATE DATABASE hopeheart;
CREATE USER 'hopeheart'@'localhost' IDENTIFIED BY 'hopeheart123';
GRANT ALL ON hopeheart.* TO 'hopeheart'@'localhost';
FLUSH PRIVILEGES;
```

### 4. Create the `.env` file

Windows (Command Prompt or PowerShell):

```
copy .env.example .env
```

macOS / Linux:

```
cp .env.example .env
```

### 5. Create the tables, build and start

```
pnpm db:migrate
pnpm build
pnpm start
```

Open http://localhost:3000. Stop the server with `Ctrl + C`.

For live reloading while you edit code, run `pnpm dev` instead of `pnpm build` and `pnpm start`.

### If something goes wrong

- `pnpm` is not recognised: close and reopen the terminal after step 2.
- `ECONNREFUSED 127.0.0.1:3306`: the database is not running. Start Docker Desktop and run `docker compose up -d`, or start your MySQL service.
- `Access denied for user`: the user or password in `.env` does not match the database. Check step 3.
- `Port 3000 is already in use`: change `PORT=3000` in `.env` to `PORT=3001` and open http://localhost:3001.

Demo requests are stored in the `demo_requests` table and page views in `analytics_events`.
The `/admin` page signs in through the Manus platform, so it only works on Manus hosting.
