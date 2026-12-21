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
    businessName: text("business_name"),
    active: boolean("active").notNull().default(true),
    confirmed: boolean("confirmed").notNull().default(false),
    organizationId: uuid("organization_id")
      .notNull()
      .references(() => organization.id, { onDelete: "cascade" }),
    personChanged: boolean("person_changed").notNull().default(false),
    noVisits: boolean("no_visits").notNull().default(false),
    createdByPersonId: uuid("created_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    updatedByPersonId: uuid("updated_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    cardId: uuid("card_id").references(() => card.id),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
    pendingDeletion: boolean("pending_deletion").notNull().default(false),
    pendingDeletionAt: timestamp("pending_deletion_at", { withTimezone: true }),
    pendingDeletionByPersonId: uuid("pending_deletion_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    pendingDeletionReason: text("pending_deletion_reason"),
  },
  (table) => ({
    orgIdx: index("address_organization_id_idx").on(table.organizationId),
    latLngIdx: index("address_lat_lng_idx").on(table.latitude, table.longitude),
    createdByIdx: index("address_created_by_idx").on(table.createdByPersonId),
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
  createdBy: one(person, {
    fields: [address.createdByPersonId],
    references: [person.id],
    relationName: "AddressCreatedBy",
  }),
  updatedBy: one(person, {
    fields: [address.updatedByPersonId],
    references: [person.id],
    relationName: "AddressUpdatedBy",
  }),
  requestedBy: one(person, {
    fields: [address.pendingDeletionByPersonId],
    references: [person.id],
    relationName: "AddressDeletionRequests",
  }),
  invites: many(addressInvite),
}));
