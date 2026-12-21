import type { Organization } from "../entities/organization";
import type { OrganizationRepository } from "../repositories/organization.repository";

export class OrganizationService {
  constructor(private readonly organizationRepository: OrganizationRepository) {}

  async getOrganization(id: string): Promise<Organization | null> {
    return this.organizationRepository.findById(id);
  }

  async getOrganizationBySlug(slug: string): Promise<Organization | null> {
    return this.organizationRepository.findBySlug(slug);
  }

  async getCurrentOrganization(): Promise<Organization | null> {
    return this.organizationRepository.findFirst();
  }

  async getAllOrganizations(): Promise<Organization[]> {
    return this.organizationRepository.findAll();
  }
}
