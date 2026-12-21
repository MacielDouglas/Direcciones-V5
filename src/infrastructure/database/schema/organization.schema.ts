import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { person } from "./person.schema";
import { address } from "./address.schema";
import { card } from "./card.schema";
import { survey } from "./survey.schema";
import { agendaEvent, agendaFieldOption } from "./agenda.schema";
import { inviteToken } from "./invite.schema";
import { meetingConnection, meetingWeekProgram } from "./meeting.schema";

export const organization = pgTable(
  "organization",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    logo: text("logo"),
    metadata: text("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (table) => ({
    slugIdx: index("organization_slug_idx").on(table.slug),
  })
);

export const organizationRelations = relations(organization, ({ many, one }) => ({
  persons: many(person),
  addresses: many(address),
  cards: many(card),
  surveys: many(survey),
  agenda: many(agendaEvent),
  agendaOptions: many(agendaFieldOption),
  inviteTokens: many(inviteToken),
  meetingConnection: one(meetingConnection),
  meetingWeekPrograms: many(meetingWeekProgram),
}));
