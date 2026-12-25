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
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    ownerPersonId: uuid("owner_person_id").references(() => person.id, {
      onDelete: "cascade",
    }),
    createdByPersonId: uuid("created_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    updatedByPersonId: uuid("updated_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    assignedPersonId: uuid("assigned_to").references(() => person.id, {
      onDelete: "set null",
    }),
    assignedAt: timestamp("assigned_at", { withTimezone: true }),
    assignedByPersonId: uuid("assigned_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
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
    cardId: uuid("card_id")
      .notNull()
      .references(() => card.id, { onDelete: "cascade" }),
    action: cardEventActionEnum("action").notNull(),
    fromPersonId: uuid("from_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    toPersonId: uuid("to_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    performedByPersonId: uuid("performed_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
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
