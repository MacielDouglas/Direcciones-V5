import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { OrganizationService } from "@/core/domains/organization/services/organization.service";
import { auth } from "@/infrastructure/auth";
import { DrizzleOrganizationRepository } from "@/infrastructure/database/repositories/organization.repository";

const organizationService = new OrganizationService(new DrizzleOrganizationRepository());

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    let org = await organizationService.getCurrentOrganization(session.user.id);

    // Fallback: o session.user.id pode não corresponder ao person.userId
    // (ex.: contas anteriores à migração para Better-Auth). Busca por email como fallback.
    if (!org && session.user.email) {
      const { db } = await import("@/infrastructure/database/client");
      const { user } = await import("@/infrastructure/database/schema");
      const { eq } = await import("drizzle-orm");

      const foundUsers = await db
        .select()
        .from(user)
        .where(eq(user.email, session.user.email))
        .limit(1);

      if (foundUsers.length > 0) {
        org = await organizationService.getCurrentOrganization(foundUsers[0].id);
      }
    }

    if (!org) {
      return NextResponse.json({ organization: null });
    }

    return NextResponse.json({
      organization: {
        id: org.id,
        name: org.name,
        slug: org.slug,
        logo: org.logo,
      },
    });
  } catch (error) {
    console.error("Erro ao buscar organização:", error);
    return NextResponse.json({ error: "Erro ao buscar dados" }, { status: 500 });
  }
}
