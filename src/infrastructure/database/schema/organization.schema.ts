import { relations } from "drizzle-orm";
import { index, pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { address } from "./address.schema";
import { agendaEvent, agendaFieldOption } from "./agenda.schema";
import { card } from "./card.schema";
import { inviteToken } from "./invite.schema";
import { meetingConnection, meetingWeekProgram } from "./meeting.schema";
import { person } from "./person.schema";
import { survey } from "./survey.schema";

export const organization = pgTable(
  "organization",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    slug: text("slug").notNull().unique(),
    logo: text("logo"),
    metadata: text("metadata"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => ({
    slugIdx: index("organization_slug_idx").on(table.slug),
  }),
);

export const organizationRelations = relations(organization, ({ many }) => ({
  persons: many(person),
  addresses: many(address),
  cards: many(card),
  agendaEvents: many(agendaEvent),
  agendaFieldOptions: many(agendaFieldOption),
  inviteTokens: many(inviteToken),
  surveys: many(survey),
  meetingWeekPrograms: many(meetingWeekProgram),
  meetingConnections: many(meetingConnection),
}));
