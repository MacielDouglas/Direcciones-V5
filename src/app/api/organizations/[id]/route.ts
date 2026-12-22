import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { OrganizationService } from "@/core/domains/organization/services/organization.service";
import { auth } from "@/infrastructure/auth";
import { DrizzleOrganizationRepository } from "@/infrastructure/database/repositories/organization.repository";

const organizationService = new OrganizationService(new DrizzleOrganizationRepository());

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { id } = await params;
    const org = await organizationService.getOrganization(id);

    if (!org) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    return NextResponse.json({
      organization: {
        id: org.id,
        name: org.name,
        slug: org.slug,
        logo: org.logo,
        metadata: org.metadata,
      },
    });
  } catch (error) {
    console.error("Erro ao buscar organização:", error);
    return NextResponse.json({ error: "Erro ao buscar dados" }, { status: 500 });
  }
}

export async function PATCH(request: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const { name, slug, logo, metadata } = body;

    if (name !== undefined && (typeof name !== "string" || !name.trim())) {
      return NextResponse.json({ error: "Nome inválido" }, { status: 400 });
    }

    if (slug !== undefined && (typeof slug !== "string" || !slug.trim())) {
      return NextResponse.json({ error: "Slug inválido" }, { status: 400 });
    }

    if (slug) {
      const existing = await organizationService.getOrganizationBySlug(slug);
      if (existing && existing.id !== id) {
        return NextResponse.json({ error: "Slug já existe" }, { status: 409 });
      }
    }

    const updated = await organizationService.updateOrganization(id, {
      name: name?.trim(),
      slug: slug?.trim().toLowerCase(),
      logo,
      metadata,
    });

    if (!updated) {
      return NextResponse.json({ error: "Organização não encontrada" }, { status: 404 });
    }

    return NextResponse.json({
      organization: {
        id: updated.id,
        name: updated.name,
        slug: updated.slug,
        logo: updated.logo,
        metadata: updated.metadata,
      },
    });
  } catch (error) {
    console.error("Erro ao atualizar organização:", error);
    return NextResponse.json({ error: "Erro ao atualizar organização" }, { status: 500 });
  }
}
