import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { AddressService } from "@/core/domains/address/services/address.service";
import { OrganizationService } from "@/core/domains/organization/services/organization.service";
import { auth } from "@/infrastructure/auth";
import { DrizzleAddressRepository } from "@/infrastructure/database/repositories/address.repository";
import { DrizzleOrganizationRepository } from "@/infrastructure/database/repositories/organization.repository";

const addressService = new AddressService(new DrizzleAddressRepository());
const organizationService = new OrganizationService(new DrizzleOrganizationRepository());

async function getCurrentUserOrganization(userId: string, email: string | undefined) {
  let org = await organizationService.getCurrentOrganization(userId);

  if (!org && email) {
    const { db } = await import("@/infrastructure/database/client");
    const { user } = await import("@/infrastructure/database/schema");
    const { eq } = await import("drizzle-orm");

    const foundUsers = await db.select().from(user).where(eq(user.email, email)).limit(1);

    if (foundUsers.length > 0) {
      org = await organizationService.getCurrentOrganization(foundUsers[0].id);
    }
  }

  return org;
}

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const userEmail = session.user.email;
    const org = await getCurrentUserOrganization(session.user.id, userEmail);

    if (!org) {
      return NextResponse.json({ addresses: [] });
    }

    const orgId = org.id;
    const addresses = await addressService.getAddressesByOrganization(orgId);

    const data = addresses.map((addr) => ({
      id: addr.id,
      type: addr.type,
      street: addr.street,
      number: addr.number,
      neighborhood: addr.neighborhood,
      city: addr.city,
      latitude: addr.latitude,
      longitude: addr.longitude,
      image: addr.image,
      info: addr.info,
      businessName: addr.businessName,
      active: addr.isActive,
      confirmed: addr.isConfirmed,
      cardId: addr.cardId,
      pendingDeletion: addr.hasPendingDeletion,
      createdAt: addr.createdAt,
    }));

    return NextResponse.json({ addresses: data });
  } catch (error) {
    console.error("Erro ao buscar endereços:", error);
    return NextResponse.json({ error: "Erro ao buscar dados" }, { status: 500 });
  }
}
