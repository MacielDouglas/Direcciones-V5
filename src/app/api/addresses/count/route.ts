import { NextResponse } from "next/server";
import { AddressService } from "@/core/domains/address/services/address.service";
import { DrizzleAddressRepository } from "@/infrastructure/database/repositories/address.repository";
import { auth } from "@/lib/auth";

const addressService = new AddressService(new DrizzleAddressRepository());

export async function GET() {
  try {
    const session = await auth();

    if (!session?.user) {
      return NextResponse.json({ error: "Não autorizado" }, { status: 401 });
    }

    const addresses = await addressService.getTotalAddressCount();

    return NextResponse.json({ count: addresses });
  } catch (error) {
    console.error("Erro ao buscar contagem de endereços:", error);
    return NextResponse.json({ error: "Erro ao buscar dados" }, { status: 500 });
  }
}
