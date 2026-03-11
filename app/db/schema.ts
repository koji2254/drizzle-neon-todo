import { text, pgEnum, boolean, pgTable, serial, timestamp, uuid } from "drizzle-orm/pg-core";

export const roleEnum = pgEnum('role', ['user', 'admin']);

export const users = pgTable("users", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  password: text("password"),
  role: roleEnum("role").default('user').notNull(),
  emailVerified: boolean("email_verified").default(false).notNull(),
  googleId: text("google_id").unique(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});


export const todo = pgTable("todo", {
  id: uuid("id").defaultRandom().primaryKey(),
  text: text("text").notNull(),
  done: boolean("done").default(false).notNull(),

  userId: uuid("user_id")
    .references(() => users.id)
    .notNull(),
});