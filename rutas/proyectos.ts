import { Hono } from "hono";
import { eq } from "drizzle-orm";
import { db } from "../db";
import { proyectos } from "../schema";

export const rutasProyectos = new Hono();

// Listar proyectos
rutasProyectos.get("/", async (c) => {
  const lista = await db.select().from(proyectos);
  return c.json(lista);
});

// Crear proyecto
rutasProyectos.post("/", async (c) => {
  const datos = await c.req.json();
  if (typeof datos.nombre !== "string" || datos.nombre.trim() === "") {
    return c.json({ error: "El nombre es obligatorio" }, 400);
  }
  if (typeof datos.color !== "string" || datos.color.trim() === "") {
    return c.json({ error: "El color es obligatorio" }, 400);
  }
  const [nuevo] = await db.insert(proyectos).values({
    nombre: datos.nombre,
    color: datos.color,
  }).returning();

  return c.json(nuevo, 201);
});

// Borrar proyecto
rutasProyectos.delete("/:id", async (c) => {
  const id = Number(c.req.param("id"));
  const [borrado] = await db.delete(proyectos).where(eq(proyectos.id, id)).returning();

  if (!borrado) {
    return c.json({ error: "Proyecto no encontrado" }, 404);
  }
  return c.json(borrado);
});