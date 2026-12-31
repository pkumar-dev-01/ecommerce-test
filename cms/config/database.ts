// cms/config/database.ts — Strapi 5 shape (client + connection.filename)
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
