import { relations } from "drizzle-orm";
import { index, pgEnum, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { address } from "./address.schema";
import { agendaEvent } from "./agenda.schema";
import { card, cardEvent } from "./card.schema";
import { inviteToken } from "./invite.schema";
import { organization } from "./organization.schema";
import { surveyPin } from "./survey.schema";
import { user } from "./user.schema";

export const personRoleEnum = pgEnum("person_role", ["member", "admin", "owner"]);

export const person = pgTable(
  "person",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    organizationId: uuid("organization_id").references(() => organization.id, {
      onDelete: "cascade",
    }),
    userId: uuid("userId")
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
  }),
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
  addresses: many(address),
  cards: many(card),
  cardEvents: many(cardEvent),
  agendaEvents: many(agendaEvent),
  inviteTokens: many(inviteToken),
  surveyPins: many(surveyPin),
}));
