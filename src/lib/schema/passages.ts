import { mysqlTable, int, text } from "drizzle-orm/mysql-core";
import { subjects } from "./subjects";

export const passages = mysqlTable("passages", {
  id: int("id").primaryKey().autoincrement(),
  subjectId: int("subject_id").notNull(),
  content: text("content").notNull(),
});
