import { mysqlTable, int, text, varchar, char } from "drizzle-orm/mysql-core";
import { passages } from "./passages";

export const questions = mysqlTable("questions", {
  id: int("id").primaryKey().autoincrement(),

  passageId: int("passage_id").notNull(),

  question: text("question").notNull(),

  optionA: text("option_a").notNull(),
  optionB: text("option_b").notNull(),
  optionC: text("option_c").notNull(),
  optionD: text("option_d").notNull(),

  correctOption: char("correct_option", { length: 1 }).notNull(),
});
