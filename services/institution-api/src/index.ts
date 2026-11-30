import { buildServer } from "./server.js";

const port = Number(process.env.PORT ?? 3003);
const host = process.env.HOST ?? "127.0.0.1";
const app = buildServer();

try {
  await app.listen({ port, host });
  console.log(`institution-api listening on http://${host}:${port}`);
} catch (error) {
  app.log.error(error);
  process.exit(1);
}
