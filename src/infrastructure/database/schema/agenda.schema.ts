import { relations } from "drizzle-orm";
import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { organization } from "./organization.schema";
import { person } from "./person.schema";

export const agendaEvent = pgTable(
  "agenda_event",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    date: timestamp("date", { withTimezone: true }).notNull(),
    time: text("time"),
    conductor: text("conductor"),
    saida: text("saida"),
    tipo: text("tipo"),
    territorio: text("territorio"),
    info: text("info"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgDateIdx: index("agenda_event_organization_id_date_idx").on(table.organizationId, table.date),
  }),
);

export const agendaFieldOption = pgTable(
  "agenda_field_option",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    field: text("field").notNull(),
    value: text("value").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgFieldIdx: index("agenda_field_option_organization_id_field_idx").on(
      table.organizationId,
      table.field,
    ),
  }),
);

export const agendaEventRelations = relations(agendaEvent, ({ one }) => ({
  organization: one(organization, {
    fields: [agendaEvent.organizationId],
    references: [organization.id],
  }),
}));

export const agendaFieldOptionRelations = relations(agendaFieldOption, ({ one }) => ({
  organization: one(organization, {
    fields: [agendaFieldOption.organizationId],
    references: [organization.id],
  }),
}));
