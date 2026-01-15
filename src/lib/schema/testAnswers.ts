import { mysqlTable, varchar, int, char, timestamp } from "drizzle-orm/mysql-core";

export const testAnswers = mysqlTable("test_answers", {
  id: int("id").primaryKey().autoincrement(),

  attemptId: varchar("attempt_id", { length: 36 }).notNull(),  // FK → test_attempts.id (UUID)
  questionId: int("question_id").notNull(),                    // FK → questions.id (INT)

  selectedOption: char("selected_option", { length: 1 }),
  correctOption: char("correct_option", { length: 1 }),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});
