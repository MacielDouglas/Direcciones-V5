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
    organizationId: uuid("organizationId")
      .notNull()
      .references(() => organization.id),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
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
    addressId: uuid("addressId"),
    suggestedByPersonId: uuid("suggestedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    confirmedByPersonId: uuid("confirmedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    cancelledByPersonId: uuid("cancelledByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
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
  suggestedByPerson: one(person, {
    fields: [surveyPin.suggestedByPersonId],
    references: [person.id],
    relationName: "pinSuggestedBy",
  }),
  confirmedByPerson: one(person, {
    fields: [surveyPin.confirmedByPersonId],
    references: [person.id],
    relationName: "pinConfirmedBy",
  }),
  cancelledByPerson: one(person, {
    fields: [surveyPin.cancelledByPersonId],
    references: [person.id],
    relationName: "pinCancelledBy",
  }),
}));
