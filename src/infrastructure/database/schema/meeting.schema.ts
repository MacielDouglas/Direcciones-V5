import { relations } from "drizzle-orm";
import { jsonb, pgTable, text, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { organization } from "./organization.schema";

export const meetingConnection = pgTable("meeting_connection", {
  id: uuid("id").primaryKey().defaultRandom(),
  organizationId: uuid("organizationId")
    .notNull()
    .references(() => organization.id, { onDelete: "cascade" })
    .unique(),
  baseUrl: text("baseUrl").notNull(),
  token: text("token").notNull(),
  createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updatedAt", { withTimezone: true })
    .notNull()
    .defaultNow()
    .$onUpdate(() => new Date()),
});

export const meetingWeekProgram = pgTable(
  "meeting_week_program",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organizationId")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    weekStart: text("weekStart").notNull(),
    weekEnd: text("weekEnd").notNull(),
    congregationName: text("congregationName").notNull().default(""),
    payload: jsonb("payload").notNull(),
    fetchedAt: timestamp("fetchedAt", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgWeekUnique: unique("meeting_week_program_org_week_unique").on(
      table.organizationId,
      table.weekStart,
    ),
  }),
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
