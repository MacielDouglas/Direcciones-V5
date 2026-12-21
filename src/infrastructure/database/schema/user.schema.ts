import { boolean, index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { session } from "./auth.schema";
import { account } from "./auth.schema";
import { person } from "./person.schema";

export const user = pgTable(
  "user",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull().unique(),
    image: text("image"),
    emailVerified: boolean("email_verified").notNull().default(false),
    role: text("role"),
    isSuperUser: boolean("is_super_user").notNull().default(false),
    banned: boolean("banned").notNull().default(false),
    banReason: text("ban_reason"),
    banExpires: timestamp("ban_expires", { withTimezone: true }),
    theme: text("theme"),
    language: text("language").notNull().default("pt"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    emailIdx: index("user_email_idx").on(table.email),
  })
);

export const userRelations = relations(user, ({ one, many }) => ({
  sessions: many(session),
  accounts: many(account),
  person: one(person, {
    fields: [user.id],
    references: [person.userId],
  }),
}));
