import { createHttpServer } from "./http/server.js";

const { app, port } = createHttpServer();

app.listen(port, () => {
  console.log(`HTTP API listening on http://localhost:${port}`);
});
