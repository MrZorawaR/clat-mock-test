import { mysqlTable, int, varchar } from "drizzle-orm/mysql-core";

export const subjects = mysqlTable("subjects", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 100 }).notNull(),
});
