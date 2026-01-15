import {
  mysqlTable,
  varchar,
  int,
  decimal,
  timestamp,
} from "drizzle-orm/mysql-core";

export const testAttempts = mysqlTable("test_attempts", {
  id: varchar("id", { length: 36 }).primaryKey(),            // UUID

  userId: varchar("user_id", { length: 36 }).notNull(),      // FK → users.id (UUID)

  // ⭐ UPDATED: Allow decimal score (supports -0.25, +1, etc.)
  score: decimal("score", { precision: 5, scale: 2 })
    .notNull()
    .default("0.00"),

  // Total questions (integer)
  total: int("total").notNull().default(0),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});
