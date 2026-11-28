# Little Bloom Kids Wellness

React / Express / tRPC / Drizzle starter, adapted from the Sandbox web-db-user template.

- `pnpm dev`: development server; honors `PORT` (default 3000).
- `pnpm build` / `pnpm start`: build and serve `dist/index.js` and `dist/public/`.
- `pnpm db:migrate`: apply checked-in migrations. `pnpm db:push`: generate and apply new schema changes.
- `pnpm check` / `pnpm test`: types and application tests.

Start with the Webdev skill's default-template guide. Platform login, storage, payments and service contracts live in its shared references; read the relevant capability before extending its helper.

`server/_core/publicConfig.ts` exposes only named public runtime values. Private keys stay server-side. The platform serves managed `/manus-storage/` assets; the application does not register a second proxy.

Platform configuration is readable and editable through `webdev.config`. Default settings are initial values, not enforced constraints. The agent may modify the files, commands and configuration or follow the flexible guide for another stack.

## Run the full server locally

1. Start a MySQL or MariaDB server and create a database and user, for example:
   `CREATE DATABASE hopeheart; CREATE USER 'hopeheart'@'localhost' IDENTIFIED BY 'change-me'; GRANT ALL ON hopeheart.* TO 'hopeheart'@'localhost';`
2. Create `.env` in the project root:
   ```
   DATABASE_URL=mysql://hopeheart:change-me@127.0.0.1:3306/hopeheart
   PORT=3000
   MANUS_JWT_SECRET=<any long random string>
   ```
3. `pnpm install`, then `pnpm db:migrate` to create the tables.
4. `pnpm build`, then `pnpm start`, and open http://localhost:3000.

Demo requests are stored in `demo_requests`; page views and button clicks in `analytics_events`.
The `/admin` page signs in through the Manus platform, so it needs `MANUS_OAUTH_API_URL` and
`MANUS_PROJECT_ID` from the hosting platform and does not work with a plain local setup.
