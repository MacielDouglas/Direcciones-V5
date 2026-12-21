import type { Repository } from "@/core/shared/repositories/repository";
import type { AgendaEvent, AgendaFieldOption } from "../entities/agenda";

export interface AgendaEventRepository extends Repository<AgendaEvent> {
  findByOrganizationId(organizationId: string): Promise<AgendaEvent[]>;
  findByOrganizationAndDate(organizationId: string, date: Date): Promise<AgendaEvent[]>;
  findUpcoming(organizationId: string, fromDate: Date): Promise<AgendaEvent[]>;
}

export interface AgendaFieldOptionRepository extends Repository<AgendaFieldOption> {
  findByOrganizationAndField(organizationId: string, field: string): Promise<AgendaFieldOption[]>;
}
