import { pgTable, pgEnum, integer, text, date, time, boolean } from "drizzle-orm/pg-core";

export const prioridadEnum = pgEnum("prioridad", ["Alta", "Media", "Baja"]);

export const proyectos = pgTable("proyectos", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  nombre: text("nombre").notNull(),
  color: text("color").notNull(),
});

export const tareas = pgTable("tareas", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  proyectoId: integer("proyecto_id").references(() => proyectos.id, { onDelete: "set null" }),
  texto: text("texto").notNull(),
  fecha: date("fecha").notNull().defaultNow(),
  hora: time("hora"),
  prioridad: prioridadEnum("prioridad").notNull().default("Media"),
  hecha: boolean("hecha").notNull().default(false),
});