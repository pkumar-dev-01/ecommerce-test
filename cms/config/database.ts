// cms/config/database.ts - Strapi 5 SQLite configuration (NX-109)
// Strapi 5 uses `client` + a nested `connection.filename`.
// The Strapi 3 forms (`connector: 'sqlite'`, `settings.filename`,
// a top-level `db: { ... }` wrapper) are obsolete and will not work here.
// This file must NOT point at backend/db/ecommerce.db from NX-108.
export default ({ env }) => ({
  connection: {
    client: 'sqlite',
    connection: {
      filename: env('DATABASE_FILENAME', '.tmp/data.db'),
    },
    useNullAsDefault: true,
    pool: { min: 0, max: 7 },
  },
});
