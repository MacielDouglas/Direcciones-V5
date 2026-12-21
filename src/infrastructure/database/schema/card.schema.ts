import { relations } from "drizzle-orm";
import { index, integer, pgEnum, pgTable, timestamp, unique, uuid } from "drizzle-orm/pg-core";
import { address } from "./address.schema";
import { organization } from "./organization.schema";
import { person } from "./person.schema";

export const cardEventActionEnum = pgEnum("card_event_action", [
  "ASSIGNED",
  "RETURNED",
  "TRANSFERRED",
]);

export const card = pgTable(
  "card",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    number: integer("number").notNull(),
    organizationId: uuid("organizationId")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    ownerPersonId: uuid("ownerPersonId").references(() => person.id, {
      onDelete: "cascade",
    }),
    createdByPersonId: uuid("createdByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    updatedByPersonId: uuid("updatedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    assignedPersonId: uuid("assignedPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    assignedAt: timestamp("assignedAt", { withTimezone: true }),
    assignedByPersonId: uuid("assignedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    orgIdx: index("card_organization_id_idx").on(table.organizationId),
    ownerIdx: index("card_owner_person_id_idx").on(table.ownerPersonId),
    assignedIdx: index("card_assigned_person_id_idx").on(table.assignedPersonId),
    orgNumberUnique: unique("card_organization_id_number_unique").on(
      table.organizationId,
      table.number,
    ),
  }),
);

export const cardEvent = pgTable(
  "card_event",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    cardId: uuid("cardId")
      .notNull()
      .references(() => card.id, { onDelete: "cascade" }),
    action: cardEventActionEnum("action").notNull(),
    fromPersonId: uuid("fromPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    toPersonId: uuid("toPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    performedByPersonId: uuid("performedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    cardIdx: index("card_event_card_id_idx").on(table.cardId),
  }),
);

export const cardRelations = relations(card, ({ one, many }) => ({
  organization: one(organization, {
    fields: [card.organizationId],
    references: [organization.id],
  }),
  ownerPerson: one(person, {
    fields: [card.ownerPersonId],
    references: [person.id],
    relationName: "cardOwner",
  }),
  assignedPerson: one(person, {
    fields: [card.assignedPersonId],
    references: [person.id],
    relationName: "cardAssigned",
  }),
  createdByPerson: one(person, {
    fields: [card.createdByPersonId],
    references: [person.id],
    relationName: "cardCreatedBy",
  }),
  updatedByPerson: one(person, {
    fields: [card.updatedByPersonId],
    references: [person.id],
    relationName: "cardUpdatedBy",
  }),
  addresses: many(address),
  events: many(cardEvent),
}));

export const cardEventRelations = relations(cardEvent, ({ one }) => ({
  card: one(card, {
    fields: [cardEvent.cardId],
    references: [card.id],
  }),
  fromPerson: one(person, {
    fields: [cardEvent.fromPersonId],
    references: [person.id],
    relationName: "cardEventFrom",
  }),
  toPerson: one(person, {
    fields: [cardEvent.toPersonId],
    references: [person.id],
    relationName: "cardEventTo",
  }),
  performedByPerson: one(person, {
    fields: [cardEvent.performedByPersonId],
    references: [person.id],
    relationName: "cardEventPerformedBy",
  }),
}));
