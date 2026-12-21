import type { Address } from "../entities/address";
import type { AddressRepository } from "../repositories/address.repository";

export class AddressService {
  constructor(private readonly addressRepository: AddressRepository) {}

  async getAddress(id: string): Promise<Address | null> {
    return this.addressRepository.findById(id);
  }

  async getAddressesByOrganization(organizationId: string): Promise<Address[]> {
    return this.addressRepository.findByOrganizationId(organizationId);
  }

  async getActiveAddresses(organizationId: string): Promise<Address[]> {
    return this.addressRepository.findActiveByOrganizationId(organizationId);
  }

  async getAddressCount(organizationId: string): Promise<number> {
    return this.addressRepository.countByOrganizationId(organizationId);
  }

  async getTotalAddressCount(): Promise<number> {
    return this.addressRepository.countAll();
  }

  async getAllAddresses(): Promise<Address[]> {
    return this.addressRepository.findAll();
  }

  async createAddress(address: Address): Promise<Address> {
    return this.addressRepository.save(address);
  }

  async updateAddress(address: Address): Promise<Address> {
    return this.addressRepository.save(address);
  }

  async deleteAddress(id: string): Promise<void> {
    return this.addressRepository.delete(id);
  }
}
