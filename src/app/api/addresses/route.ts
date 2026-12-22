import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { AddressService } from "@/core/domains/address/services/address.service";
import { auth } from "@/infrastructure/auth";
import { DrizzleAddressRepository } from "@/infrastructure/database/repositories/address.repository";

const addressService = new AddressService(new DrizzleAddressRepository());

export async function GET() {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const addresses = await addressService.getAllAddresses();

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
