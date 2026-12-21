import { relations } from "drizzle-orm";
import { index, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { address } from "./address.schema";
import { organization } from "./organization.schema";
import { person } from "./person.schema";

export const addressInviteTypeEnum = pgEnum("address_invite_type", [
  "CELEBRATION",
  "CONVENTION",
  "OTHER",
]);
export const tokenTypeEnum = pgEnum("token_type", ["OWNER_ONBOARDING", "INVITE"]);

export const addressInvite = pgTable(
  "address_invite",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    addressId: uuid("address_id")
      .notNull()
      .references(() => address.id, { onDelete: "cascade" }),
    year: text("year").notNull(),
    type: addressInviteTypeEnum("type").notNull(),
    otherLabel: text("other_label"),
    deliveredByPersonId: uuid("delivered_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    addressYearIdx: index("address_invite_address_year_idx").on(table.addressId, table.year),
  }),
);

export const inviteToken = pgTable(
  "invite_token",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    token: text("token").notNull().unique(),
    type: tokenTypeEnum("type").notNull().default("INVITE"),
    organizationId: uuid("organization_id").references(() => organization.id, {
      onDelete: "cascade",
    }),
    role: text("role").notNull().default("member"),
    createdByPersonId: uuid("created_by_person_id")
      .notNull()
      .references(() => person.id, { onDelete: "cascade" }),
    personId: uuid("person_id").references(() => person.id, {
      onDelete: "cascade",
    }),
    expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
    usedAt: timestamp("used_at", { withTimezone: true }),
    usedByPersonId: uuid("used_by_person_id").references(() => person.id, {
      onDelete: "set null",
    }),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    tokenIdx: index("invite_token_token_idx").on(table.token),
    orgIdx: index("invite_token_organization_id_idx").on(table.organizationId),
    typeIdx: index("invite_token_type_idx").on(table.type),
    personIdx: index("invite_token_person_id_idx").on(table.personId),
  }),
);

export const addressInviteRelations = relations(addressInvite, ({ one }) => ({
  address: one(address, {
    fields: [addressInvite.addressId],
    references: [address.id],
  }),
  deliveredBy: one(person, {
    fields: [addressInvite.deliveredByPersonId],
    references: [person.id],
    relationName: "AddressInviteDeliveredBy",
  }),
}));

export const inviteTokenRelations = relations(inviteToken, ({ one }) => ({
  organization: one(organization, {
    fields: [inviteToken.organizationId],
    references: [organization.id],
  }),
  createdBy: one(person, {
    fields: [inviteToken.createdByPersonId],
    references: [person.id],
    relationName: "InviteTokensCreated",
  }),
  person: one(person, {
    fields: [inviteToken.personId],
    references: [person.id],
    relationName: "InviteTokenPerson",
  }),
  usedBy: one(person, {
    fields: [inviteToken.usedByPersonId],
    references: [person.id],
    relationName: "InviteTokensUsed",
  }),
}));
