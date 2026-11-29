import { sqliteTable, text, integer } from "drizzle-orm/sqlite-core";
export const challenges = sqliteTable("challenges", {
  id: text("id").primaryKey(), answerHash: text("answer_hash").notNull(),
  expires: integer("expires").notNull(), client: text("client").notNull(),
});
export const rateLimits = sqliteTable("rate_limits", {
  id: text("id").primaryKey(), count: integer("count").notNull(), expires: integer("expires").notNull(),
});
export const projects = sqliteTable("projects", {
  id: text("id").primaryKey(), title: text("title").notNull(),
  category: text("category").notNull(), year: text("year").notNull(),
  description: text("description").notNull(), tags: text("tags").notNull(),
  url: text("url").notNull(), repository: text("repository").notNull(),
  visual: text("visual").notNull(), createdAt: integer("created_at").notNull(),
});
