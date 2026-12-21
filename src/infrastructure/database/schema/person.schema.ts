import { boolean, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { user } from "./user.schema";
import { organization } from "./organization.schema";
import { address } from "./address.schema";
import { card } from "./card.schema";
import { cardEvent } from "./card.schema";
import { surveyPin } from "./survey.schema";
import { agendaEvent } from "./agenda.schema";
import { inviteToken } from "./invite.schema";

export const personRoleEnum = pgEnum("person_role", ["member", "admin", "owner"]);

export const person = pgTable(
  "person",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id").references(() => organization.id, {
      onDelete: "cascade",
    }),
    userId: uuid("user_id")
      .references(() => user.id, { onDelete: "cascade" })
      .unique(),
    name: text("name").notNull(),
    role: text("role"),
    lastActiveAt: timestamp("last_active_at", { withTimezone: true }).notNull().defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    orgIdx: index("person_organization_id_idx").on(table.organizationId),
    userIdx: index("person_user_id_idx").on(table.userId),
  })
);

export const personRelations = relations(person, ({ one, many }) => ({
  organization: one(organization, {
    fields: [person.organizationId],
    references: [organization.id],
  }),
  user: one(user, {
    fields: [person.userId],
    references: [user.id],
  }),
  cardsOwned: many(card, { relationName: "CardOwner" }),
  cardsAssigned: many(card, { relationName: "CardAssignedTo" }),
  createdCards: many(card, { relationName: "CardCreatedBy" }),
  updatedCards: many(card, { relationName: "CardUpdatedBy" }),
  cardEvents: many(cardEvent, { relationName: "CardEventWorker" }),
  actorCardEvents: many(cardEvent, { relationName: "CardEventActor" }),
  lastWorkedCards: many(card, { relationName: "CardLastWorkedBy" }),
  createdAddresses: many(address, { relationName: "AddressCreatedBy" }),
  updatedAddresses: many(address, { relationName: "AddressUpdatedBy" }),
  deletionRequests: many(address, { relationName: "AddressDeletionRequests" }),
  inviteDeliveries: many(address, { relationName: "AddressInviteDeliveredBy" }),
  surveysCreated: many(surveyPin, { relationName: "SurveyCreatedPins" }),
  surveysConfirmed: many(surveyPin, { relationName: "SurveyConfirmedPins" }),
  agendaConductor: many(agendaEvent, { relationName: "AgendaEventConductor" }),
  inviteTokensCreated: many(inviteToken, { relationName: "InviteTokensCreated" }),
  inviteTokensUsed: many(inviteToken, { relationName: "InviteTokensUsed" }),
  inviteTokens: many(inviteToken, { relationName: "InviteTokenPerson" }),
}));

import { index } from "drizzle-orm/pg-core";
