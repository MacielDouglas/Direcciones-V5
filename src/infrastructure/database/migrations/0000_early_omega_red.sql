CREATE TYPE "public"."address_type" AS ENUM('residencial', 'comercial', 'outro');--> statement-breakpoint
CREATE TYPE "public"."card_event_action" AS ENUM('ASSIGNED', 'RETURNED', 'TRANSFERRED');--> statement-breakpoint
CREATE TYPE "public"."address_invite_type" AS ENUM('CELEBRATION', 'CONVENTION', 'OTHER');--> statement-breakpoint
CREATE TYPE "public"."token_type" AS ENUM('OWNER_ONBOARDING', 'INVITE');--> statement-breakpoint
CREATE TYPE "public"."person_role" AS ENUM('member', 'admin', 'owner');--> statement-breakpoint
CREATE TYPE "public"."pin_status" AS ENUM('PENDING', 'SUGGESTED', 'CONFIRMED', 'CANCELLED');--> statement-breakpoint
CREATE TABLE "address" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"type" text NOT NULL,
	"street" text NOT NULL,
	"number" text NOT NULL,
	"neighborhood" text NOT NULL,
	"city" text NOT NULL,
	"latitude" double precision,
	"longitude" double precision,
	"image" text,
	"info" text,
	"businessName" text,
	"active" boolean DEFAULT true NOT NULL,
	"confirmed" boolean DEFAULT false NOT NULL,
	"organizationId" uuid NOT NULL,
	"personChanged" boolean DEFAULT false NOT NULL,
	"noVisits" boolean DEFAULT false NOT NULL,
	"createdByPersonId" uuid,
	"updatedByPersonId" uuid,
	"cardId" uuid,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	"pendingDeletion" boolean DEFAULT false NOT NULL,
	"pendingDeletionAt" timestamp with time zone,
	"pendingDeletionByPersonId" uuid,
	"pendingDeletionReason" text
);
--> statement-breakpoint
CREATE TABLE "agenda_event" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organizationId" uuid NOT NULL,
	"date" timestamp with time zone NOT NULL,
	"time" text,
	"conductorPersonId" uuid,
	"saida" text,
	"tipo" text,
	"territorio" text,
	"info" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "agenda_field_option" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organizationId" uuid NOT NULL,
	"field" text NOT NULL,
	"value" text NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "account" (
	"id" text PRIMARY KEY NOT NULL,
	"userId" uuid NOT NULL,
	"accountId" text NOT NULL,
	"providerId" text NOT NULL,
	"accessToken" text,
	"refreshToken" text,
	"idToken" text,
	"accessTokenExpiresAt" timestamp with time zone,
	"refreshTokenExpiresAt" timestamp with time zone,
	"scope" text,
	"password" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "account_provider_id_account_id_unique" UNIQUE("providerId","accountId")
);
--> statement-breakpoint
CREATE TABLE "session" (
	"id" text PRIMARY KEY NOT NULL,
	"token" text NOT NULL,
	"userId" uuid NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"ipAddress" text,
	"userAgent" text,
	"impersonatedBy" text,
	"activeOrganizationId" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "session_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "verification" (
	"id" text PRIMARY KEY NOT NULL,
	"identifier" text NOT NULL,
	"value" text NOT NULL,
	"expiresAt" timestamp with time zone NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "card" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"number" integer NOT NULL,
	"organizationId" uuid NOT NULL,
	"ownerPersonId" uuid,
	"createdByPersonId" uuid,
	"updatedByPersonId" uuid,
	"assignedPersonId" uuid,
	"assignedAt" timestamp with time zone,
	"assignedByPersonId" uuid,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "card_organization_id_number_unique" UNIQUE("organizationId","number")
);
--> statement-breakpoint
CREATE TABLE "card_event" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"cardId" uuid NOT NULL,
	"action" "card_event_action" NOT NULL,
	"fromPersonId" uuid,
	"toPersonId" uuid,
	"performedByPersonId" uuid,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "address_invite" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"addressId" uuid NOT NULL,
	"year" text NOT NULL,
	"type" "address_invite_type" NOT NULL,
	"otherLabel" text,
	"deliveredByPersonId" uuid,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invite_token" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"token" text NOT NULL,
	"type" "token_type" DEFAULT 'INVITE' NOT NULL,
	"organizationId" uuid,
	"role" text DEFAULT 'member' NOT NULL,
	"createdByPersonId" uuid NOT NULL,
	"personId" uuid,
	"expiresAt" timestamp with time zone NOT NULL,
	"usedAt" timestamp with time zone,
	"usedByPersonId" uuid,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "invite_token_token_unique" UNIQUE("token")
);
--> statement-breakpoint
CREATE TABLE "meeting_connection" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organizationId" uuid NOT NULL,
	"baseUrl" text NOT NULL,
	"token" text NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "meeting_connection_organizationId_unique" UNIQUE("organizationId")
);
--> statement-breakpoint
CREATE TABLE "meeting_week_program" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organizationId" uuid NOT NULL,
	"weekStart" text NOT NULL,
	"weekEnd" text NOT NULL,
	"congregationName" text DEFAULT '' NOT NULL,
	"payload" jsonb NOT NULL,
	"fetchedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "meeting_week_program_org_week_unique" UNIQUE("organizationId","weekStart")
);
--> statement-breakpoint
CREATE TABLE "organization" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"slug" text NOT NULL,
	"logo" text,
	"metadata" text,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "organization_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
CREATE TABLE "person" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organizationId" uuid,
	"userId" uuid,
	"name" text NOT NULL,
	"role" text,
	"lastActiveAt" timestamp with time zone DEFAULT now() NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "person_userId_unique" UNIQUE("userId")
);
--> statement-breakpoint
CREATE TABLE "survey" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"organizationId" uuid NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "survey_pin" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"surveyId" uuid NOT NULL,
	"latitude" double precision NOT NULL,
	"longitude" double precision NOT NULL,
	"status" "pin_status" DEFAULT 'PENDING' NOT NULL,
	"addressId" uuid,
	"suggestedByPersonId" uuid,
	"confirmedByPersonId" uuid,
	"cancelledByPersonId" uuid,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "user" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"name" text NOT NULL,
	"email" text NOT NULL,
	"image" text,
	"emailVerified" boolean DEFAULT false NOT NULL,
	"role" text,
	"isSuperUser" boolean DEFAULT false NOT NULL,
	"banned" boolean DEFAULT false NOT NULL,
	"banReason" text,
	"banExpires" timestamp with time zone,
	"theme" text,
	"language" text DEFAULT 'pt' NOT NULL,
	"createdAt" timestamp with time zone DEFAULT now() NOT NULL,
	"updatedAt" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "user_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "address" ADD CONSTRAINT "address_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "address" ADD CONSTRAINT "address_createdByPersonId_person_id_fk" FOREIGN KEY ("createdByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "address" ADD CONSTRAINT "address_updatedByPersonId_person_id_fk" FOREIGN KEY ("updatedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "address" ADD CONSTRAINT "address_cardId_card_id_fk" FOREIGN KEY ("cardId") REFERENCES "public"."card"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "address" ADD CONSTRAINT "address_pendingDeletionByPersonId_person_id_fk" FOREIGN KEY ("pendingDeletionByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "agenda_event" ADD CONSTRAINT "agenda_event_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "agenda_event" ADD CONSTRAINT "agenda_event_conductorPersonId_person_id_fk" FOREIGN KEY ("conductorPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "agenda_field_option" ADD CONSTRAINT "agenda_field_option_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "account" ADD CONSTRAINT "account_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "session" ADD CONSTRAINT "session_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card" ADD CONSTRAINT "card_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card" ADD CONSTRAINT "card_ownerPersonId_person_id_fk" FOREIGN KEY ("ownerPersonId") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card" ADD CONSTRAINT "card_createdByPersonId_person_id_fk" FOREIGN KEY ("createdByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card" ADD CONSTRAINT "card_updatedByPersonId_person_id_fk" FOREIGN KEY ("updatedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card" ADD CONSTRAINT "card_assignedPersonId_person_id_fk" FOREIGN KEY ("assignedPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card" ADD CONSTRAINT "card_assignedByPersonId_person_id_fk" FOREIGN KEY ("assignedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card_event" ADD CONSTRAINT "card_event_cardId_card_id_fk" FOREIGN KEY ("cardId") REFERENCES "public"."card"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card_event" ADD CONSTRAINT "card_event_fromPersonId_person_id_fk" FOREIGN KEY ("fromPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card_event" ADD CONSTRAINT "card_event_toPersonId_person_id_fk" FOREIGN KEY ("toPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "card_event" ADD CONSTRAINT "card_event_performedByPersonId_person_id_fk" FOREIGN KEY ("performedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "address_invite" ADD CONSTRAINT "address_invite_addressId_address_id_fk" FOREIGN KEY ("addressId") REFERENCES "public"."address"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "address_invite" ADD CONSTRAINT "address_invite_deliveredByPersonId_person_id_fk" FOREIGN KEY ("deliveredByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invite_token" ADD CONSTRAINT "invite_token_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invite_token" ADD CONSTRAINT "invite_token_createdByPersonId_person_id_fk" FOREIGN KEY ("createdByPersonId") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invite_token" ADD CONSTRAINT "invite_token_personId_person_id_fk" FOREIGN KEY ("personId") REFERENCES "public"."person"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invite_token" ADD CONSTRAINT "invite_token_usedByPersonId_person_id_fk" FOREIGN KEY ("usedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meeting_connection" ADD CONSTRAINT "meeting_connection_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "meeting_week_program" ADD CONSTRAINT "meeting_week_program_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "person" ADD CONSTRAINT "person_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "person" ADD CONSTRAINT "person_userId_user_id_fk" FOREIGN KEY ("userId") REFERENCES "public"."user"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey" ADD CONSTRAINT "survey_organizationId_organization_id_fk" FOREIGN KEY ("organizationId") REFERENCES "public"."organization"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_pin" ADD CONSTRAINT "survey_pin_surveyId_survey_id_fk" FOREIGN KEY ("surveyId") REFERENCES "public"."survey"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_pin" ADD CONSTRAINT "survey_pin_suggestedByPersonId_person_id_fk" FOREIGN KEY ("suggestedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_pin" ADD CONSTRAINT "survey_pin_confirmedByPersonId_person_id_fk" FOREIGN KEY ("confirmedByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "survey_pin" ADD CONSTRAINT "survey_pin_cancelledByPersonId_person_id_fk" FOREIGN KEY ("cancelledByPersonId") REFERENCES "public"."person"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "address_organization_id_idx" ON "address" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "address_card_id_idx" ON "address" USING btree ("cardId");--> statement-breakpoint
CREATE INDEX "address_pending_deletion_idx" ON "address" USING btree ("pendingDeletion");--> statement-breakpoint
CREATE INDEX "agenda_event_organization_id_date_idx" ON "agenda_event" USING btree ("organizationId","date");--> statement-breakpoint
CREATE INDEX "agenda_field_option_organization_id_field_idx" ON "agenda_field_option" USING btree ("organizationId","field");--> statement-breakpoint
CREATE INDEX "account_user_id_idx" ON "account" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "session_user_id_idx" ON "session" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "card_organization_id_idx" ON "card" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "card_owner_person_id_idx" ON "card" USING btree ("ownerPersonId");--> statement-breakpoint
CREATE INDEX "card_assigned_person_id_idx" ON "card" USING btree ("assignedPersonId");--> statement-breakpoint
CREATE INDEX "card_event_card_id_idx" ON "card_event" USING btree ("cardId");--> statement-breakpoint
CREATE INDEX "address_invite_address_year_idx" ON "address_invite" USING btree ("addressId","year");--> statement-breakpoint
CREATE INDEX "invite_token_token_idx" ON "invite_token" USING btree ("token");--> statement-breakpoint
CREATE INDEX "invite_token_organization_id_idx" ON "invite_token" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "invite_token_type_idx" ON "invite_token" USING btree ("type");--> statement-breakpoint
CREATE INDEX "invite_token_person_id_idx" ON "invite_token" USING btree ("personId");--> statement-breakpoint
CREATE INDEX "organization_slug_idx" ON "organization" USING btree ("slug");--> statement-breakpoint
CREATE INDEX "person_organization_id_idx" ON "person" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "person_user_id_idx" ON "person" USING btree ("userId");--> statement-breakpoint
CREATE INDEX "survey_organization_id_idx" ON "survey" USING btree ("organizationId");--> statement-breakpoint
CREATE INDEX "survey_pin_survey_id_idx" ON "survey_pin" USING btree ("surveyId");--> statement-breakpoint
CREATE INDEX "user_email_idx" ON "user" USING btree ("email");