import { relations } from "drizzle-orm";
import { doublePrecision, index, pgEnum, pgTable, timestamp, uuid } from "drizzle-orm/pg-core";
import { organization } from "./organization.schema";
import { person } from "./person.schema";

export const pinStatusEnum = pgEnum("pin_status", [
  "PENDING",
  "SUGGESTED",
  "CONFIRMED",
  "CANCELLED",
]);

export const survey = pgTable(
  "survey",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    orgIdx: index("survey_organization_id_idx").on(table.organizationId),
  }),
);

export const surveyPin = pgTable(
  "survey_pin",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    surveyId: uuid("surveyId")
      .notNull()
      .references(() => survey.id, { onDelete: "cascade" }),
    latitude: doublePrecision("latitude").notNull(),
    longitude: doublePrecision("longitude").notNull(),
    status: pinStatusEnum("status").notNull().default("PENDING"),
    createdByPersonId: uuid("createdByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    confirmedByPersonId: uuid("confirmedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    surveyIdx: index("survey_pin_survey_id_idx").on(table.surveyId),
  }),
);

export const surveyRelations = relations(survey, ({ one, many }) => ({
  organization: one(organization, {
    fields: [survey.organizationId],
    references: [organization.id],
  }),
  pins: many(surveyPin),
}));

export const surveyPinRelations = relations(surveyPin, ({ one }) => ({
  survey: one(survey, {
    fields: [surveyPin.surveyId],
    references: [survey.id],
  }),
  createdByPerson: one(person, {
    fields: [surveyPin.createdByPersonId],
    references: [person.id],
    relationName: "pinCreatedBy",
  }),
  confirmedByPerson: one(person, {
    fields: [surveyPin.confirmedByPersonId],
    references: [person.id],
    relationName: "pinConfirmedBy",
  }),
}));
