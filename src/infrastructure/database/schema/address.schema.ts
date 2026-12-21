import { relations } from "drizzle-orm";
import {
  boolean,
  doublePrecision,
  index,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";
import { card } from "./card.schema";
import { addressInvite } from "./invite.schema";
import { organization } from "./organization.schema";
import { person } from "./person.schema";

export const addressTypeEnum = pgEnum("address_type", ["residencial", "comercial", "outro"]);

export const address = pgTable(
  "address",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    type: text("type").notNull(),
    street: text("street").notNull(),
    number: text("number").notNull(),
    neighborhood: text("neighborhood").notNull(),
    city: text("city").notNull(),
    latitude: doublePrecision("latitude"),
    longitude: doublePrecision("longitude"),
    image: text("image"),
    info: text("info"),
    businessName: text("businessName"),
    active: boolean("active").notNull().default(true),
    confirmed: boolean("confirmed").notNull().default(false),
    organizationId: uuid("organizationId")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    personChanged: boolean("personChanged").notNull().default(false),
    noVisits: boolean("noVisits").notNull().default(false),
    createdByPersonId: uuid("createdByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    updatedByPersonId: uuid("updatedByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    cardId: uuid("cardId").references(() => card.id),
    createdAt: timestamp("createdAt", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updatedAt", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    pendingDeletion: boolean("pendingDeletion").notNull().default(false),
    pendingDeletionAt: timestamp("pendingDeletionAt", { withTimezone: true }),
    pendingDeletionByPersonId: uuid("pendingDeletionByPersonId").references(() => person.id, {
      onDelete: "set null",
    }),
    pendingDeletionReason: text("pendingDeletionReason"),
  },
  (table) => ({
    orgIdx: index("address_organization_id_idx").on(table.organizationId),
    cardIdx: index("address_card_id_idx").on(table.cardId),
    pendingDeletionIdx: index("address_pending_deletion_idx").on(table.pendingDeletion),
  }),
);

export const addressRelations = relations(address, ({ one, many }) => ({
  organization: one(organization, {
    fields: [address.organizationId],
    references: [organization.id],
  }),
  card: one(card, {
    fields: [address.cardId],
    references: [card.id],
  }),
  createdByPerson: one(person, {
    fields: [address.createdByPersonId],
    references: [person.id],
    relationName: "addressCreatedBy",
  }),
  updatedByPerson: one(person, {
    fields: [address.updatedByPersonId],
    references: [person.id],
    relationName: "addressUpdatedBy",
  }),
  pendingDeletionByPerson: one(person, {
    fields: [address.pendingDeletionByPersonId],
    references: [person.id],
    relationName: "addressPendingDeletionBy",
  }),
  invites: many(addressInvite),
}));
