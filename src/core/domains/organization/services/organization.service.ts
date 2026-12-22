import { Organization, type OrganizationProps } from "../entities/organization";
import type { OrganizationRepository } from "../repositories/organization.repository";

export class OrganizationService {
  constructor(private readonly organizationRepository: OrganizationRepository) {}

  async getOrganization(id: string): Promise<Organization | null> {
    return this.organizationRepository.findById(id);
  }

  async getOrganizationBySlug(slug: string): Promise<Organization | null> {
    return this.organizationRepository.findBySlug(slug);
  }

  async getCurrentOrganization(userId?: string): Promise<Organization | null> {
    if (userId) {
      return this.organizationRepository.findByUserId(userId);
    }
    return this.organizationRepository.findFirst();
  }

  async getAllOrganizations(): Promise<Organization[]> {
    return this.organizationRepository.findAll();
  }

  async createOrganization(
    props: Omit<OrganizationProps, "id" | "createdAt">,
  ): Promise<Organization> {
    const organization = Organization.create({
      ...props,
      id: crypto.randomUUID(),
      createdAt: new Date(),
    });
    return this.organizationRepository.save(organization);
  }

  async updateOrganization(
    id: string,
    data: Partial<Pick<OrganizationProps, "name" | "slug" | "logo" | "metadata">>,
  ): Promise<Organization | null> {
    const existing = await this.organizationRepository.findById(id);
    if (!existing) return null;

    if (data.name) existing.updateName(data.name);
    if (data.logo !== undefined) existing.updateLogo(data.logo);

    return this.organizationRepository.save(existing);
  }
}
