import { Hono } from "hono";
import { rutasTareas } from "./rutas/tareas";
import { rutasProyectos } from "./rutas/proyectos";
import { cors } from "hono/cors";

const app = new Hono();

app.use("*", cors({
  origin: ["http://127.0.0.1:5500", "http://localhost:5500"],
}));

app.get("/ping", (c) => {
  return c.text("pong");
});

app.route("/tareas", rutasTareas);
app.route("/proyectos", rutasProyectos);

export default app;