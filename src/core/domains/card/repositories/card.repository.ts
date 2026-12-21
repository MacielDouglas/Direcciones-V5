import type { Repository } from "@/core/shared/repositories/repository";
import type { Card } from "../entities/card";

export interface CardRepository extends Repository<Card> {
  findByOrganizationId(organizationId: string): Promise<Card[]>;
  findAvailableByOrganizationId(organizationId: string): Promise<Card[]>;
  findAssignedByOrganizationId(organizationId: string): Promise<Card[]>;
  findByAssignedPersonId(personId: string): Promise<Card[]>;
  findByOrganizationAndNumber(organizationId: string, number: number): Promise<Card | null>;
}
