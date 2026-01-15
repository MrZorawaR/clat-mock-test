import {
  mysqlTable,
  varchar,
  boolean,
  timestamp,
} from "drizzle-orm/mysql-core";

export const userModel = mysqlTable("users", {
  id: varchar("id", { length: 36 }).primaryKey(), // UUID

  name: varchar("name", { length: 150 }),

  email: varchar("email", { length: 255 }).notNull().unique(),
  password: varchar("password", { length: 255 }).notNull(),

  firstName: varchar("first_name", { length: 255 }),
  lastName: varchar("last_name", { length: 255 }),
  phoneNo: varchar("phone_no", { length: 255 }),
  state: varchar("state", { length: 255 }),
  city: varchar("city", { length: 255 }),
  role: varchar("role", { length: 50 }),

  verified: boolean("verified").notNull().default(false),

  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow().onUpdateNow(),
});