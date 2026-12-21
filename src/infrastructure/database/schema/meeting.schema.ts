import { jsonb, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { organization } from "./organization.schema";

export const meetingConnection = pgTable(
  "meeting_connection",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" })
      .unique(),
    baseUrl: text("base_url").notNull(),
    token: text("token").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  }
);

export const meetingWeekProgram = pgTable(
  "meeting_week_program",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    weekStart: text("week_start").notNull(),
    weekEnd: text("week_end").notNull(),
    congregationName: text("congregation_name").notNull().default(""),
    payload: jsonb("payload").notNull(),
    fetchedAt: timestamp("fetched_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgWeekUnique: unique("meeting_week_program_org_week_unique").on(
      table.organizationId,
      table.weekStart
    ),
  })
);

export const meetingConnectionRelations = relations(meetingConnection, ({ one }) => ({
  organization: one(organization, {
    fields: [meetingConnection.organizationId],
    references: [organization.id],
  }),
}));

export const meetingWeekProgramRelations = relations(meetingWeekProgram, ({ one }) => ({
  organization: one(organization, {
    fields: [meetingWeekProgram.organizationId],
    references: [organization.id],
  }),
}));
