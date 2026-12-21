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
    assignedPersonId: uuid("assigned_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    lastWorkedByPersonId: uuid("last_worked_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    startDate: timestamp("start_date", { withTimezone: true }),
    endDate: timestamp("end_date", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    orgNumberUnique: unique("card_org_number_unique").on(table.organizationId, table.number),
    assignedIdx: index("card_assigned_person_id_idx").on(table.assignedPersonId),
    lastWorkedIdx: index("card_last_worked_by_person_id_idx").on(table.lastWorkedByPersonId),
    ownerIdx: index("card_owner_person_id_idx").on(table.ownerPersonId),
    orgIdx: index("card_organization_id_idx").on(table.organizationId),
  }),
);

export const cardEvent = pgTable(
  "card_event",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    cardId: uuid("card_id")
      .notNull()
      .references(() => card.id, { onDelete: "cascade" }),
    personId: uuid("person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    actorPersonId: uuid("actor_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    action: cardEventActionEnum("action").notNull(),
    date: timestamp("date", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    cardIdx: index("card_event_card_id_idx").on(table.cardId),
    personIdx: index("card_event_person_id_idx").on(table.personId),
  }),
);

export const cardRelations = relations(card, ({ one, many }) => ({
  organization: one(organization, {
    fields: [card.organizationId],
    references: [organization.id],
  }),
  owner: one(person, {
    fields: [card.ownerPersonId],
    references: [person.id],
    relationName: "CardOwner",
  }),
  createdBy: one(person, {
    fields: [card.createdByPersonId],
    references: [person.id],
    relationName: "CardCreatedBy",
  }),
  updatedBy: one(person, {
    fields: [card.updatedByPersonId],
    references: [person.id],
    relationName: "CardUpdatedBy",
  }),
  assignedTo: one(person, {
    fields: [card.assignedPersonId],
    references: [person.id],
    relationName: "CardAssignedTo",
  }),
  lastWorkedBy: one(person, {
    fields: [card.lastWorkedByPersonId],
    references: [person.id],
    relationName: "CardLastWorkedBy",
  }),
  addresses: many(address),
  events: many(cardEvent),
}));

export const cardEventRelations = relations(cardEvent, ({ one }) => ({
  card: one(card, {
    fields: [cardEvent.cardId],
    references: [card.id],
  }),
  person: one(person, {
    fields: [cardEvent.personId],
    references: [person.id],
    relationName: "CardEventWorker",
  }),
  actor: one(person, {
    fields: [cardEvent.actorPersonId],
    references: [person.id],
    relationName: "CardEventActor",
  }),
}));
