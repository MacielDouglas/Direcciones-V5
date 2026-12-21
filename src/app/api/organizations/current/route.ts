import { NextResponse } from "next/server";
import { OrganizationService } from "@/core/domains/organization/services/organization.service";
import { DrizzleOrganizationRepository } from "@/infrastructure/database/repositories/organization.repository";
import { auth } from "@/lib/auth";

const organizationService = new OrganizationService(new DrizzleOrganizationRepository());

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const org = await organizationService.getCurrentOrganization();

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
