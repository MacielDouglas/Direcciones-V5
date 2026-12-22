import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { OrganizationService } from "@/core/domains/organization/services/organization.service";
import { auth } from "@/infrastructure/auth";
import { DrizzleOrganizationRepository } from "@/infrastructure/database/repositories/organization.repository";

const organizationService = new OrganizationService(new DrizzleOrganizationRepository());

export async function POST(request: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const body = await request.json();
    const { name, slug, logo, metadata } = body;

    if (!name || typeof name !== "string") {
      return NextResponse.json({ error: "Nome é obrigatório" }, { status: 400 });
    }

    if (!slug || typeof slug !== "string") {
      return NextResponse.json({ error: "Slug é obrigatório" }, { status: 400 });
    }

    const existing = await organizationService.getOrganizationBySlug(slug);
    if (existing) {
      return NextResponse.json({ error: "Slug já existe" }, { status: 409 });
    }

    const org = await organizationService.createOrganization({
      name: name.trim(),
      slug: slug.trim().toLowerCase(),
      logo: logo ?? null,
      metadata: metadata ?? null,
    });

    return NextResponse.json(
      {
        organization: {
          id: org.id,
          name: org.name,
          slug: org.slug,
          logo: org.logo,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Erro ao criar organização:", error);
    return NextResponse.json({ error: "Erro ao criar organização" }, { status: 500 });
  }
}
