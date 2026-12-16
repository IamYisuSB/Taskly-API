import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { tareas } from "../schema";

export const rutasTareas = new Hono();

rutasTareas.get("/", async (c) => {
  const lista = await db.select().from(tareas).orderBy(tareas.fecha, tareas.id);
  return c.json(lista);
});

rutasTareas.post("/", async (c) => {
  const datos = await c.req.json();
    if (typeof datos.texto !== "string" || datos.texto.trim() === "") {
    return c.json({ error: "El texto es obligatorio" }, 400);
  }

  const prioridades = ["Alta", "Media", "Baja"];
  if (datos.prioridad && !prioridades.includes(datos.prioridad)) {
    return c.json({ error: "La prioridad debe ser Alta, Media o Baja" }, 400);
  }
  const [nueva] = await db.insert(tareas).values({
    texto: datos.texto,
    proyectoId: datos.proyectoId,
    fecha: datos.fecha,
    hora: datos.hora,
    prioridad: datos.prioridad,
  }).returning();

  return c.json(nueva, 201);
});

rutasTareas.patch("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const datos = await c.req.json();

  const [actualizada] = await db.update(tareas)
    .set({ hecha: datos.hecha })
    .where(eq(tareas.id, id))
    .returning();

  if (!actualizada) {
    return c.json({ error: "Tarea no encontrada" }, 404);
  }
  return c.json(actualizada);
});

rutasTareas.delete("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const [borrada] = await db.delete(tareas).where(eq(tareas.id, id)).returning();

  if (!borrada) {
    return c.json({ error: "Tarea no encontrada" }, 404);
  }
  return c.json(borrada);
});