import { Entity } from "@/core/shared/entities/entity";

export interface CardProps {
  id: string;
  number: number;
  organizationId: string;
  ownerPersonId?: string | null;
  createdByPersonId?: string | null;
  updatedByPersonId?: string | null;
  assignedPersonId?: string | null;
  lastWorkedByPersonId?: string | null;
  startDate?: Date | null;
  endDate?: Date | null;
  createdAt: Date;
  updatedAt: Date;
}

export type CardEventAction = "ASSIGNED" | "RETURNED" | "TRANSFERRED";

export class Card extends Entity<CardProps> {
  private constructor(props: CardProps) {
    super(props);
  }

  public static create(props: CardProps): Card {
    return new Card(props);
  }

  public static fromDatabase(row: Record<string, unknown>): Card {
    return new Card({
      id: row.id as string,
      number: row.number as number,
      organizationId: row.organizationId as string,
      ownerPersonId: row.ownerPersonId as string | null,
      createdByPersonId: row.createdByPersonId as string | null,
      updatedByPersonId: row.updatedByPersonId as string | null,
      assignedPersonId: row.assignedPersonId as string | null,
      lastWorkedByPersonId: row.lastWorkedByPersonId as string | null,
      startDate: row.startDate as Date | null,
      endDate: row.endDate as Date | null,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
    });
  }

  public get number(): number {
    return this.props.number;
  }

  public get organizationId(): string {
    return this.props.organizationId;
  }

  public get ownerPersonId(): string | null | undefined {
    return this.props.ownerPersonId;
  }

  public get assignedPersonId(): string | null | undefined {
    return this.props.assignedPersonId;
  }

  public get lastWorkedByPersonId(): string | null | undefined {
    return this.props.lastWorkedByPersonId;
  }

  public get startDate(): Date | null | undefined {
    return this.props.startDate;
  }

  public get endDate(): Date | null | undefined {
    return this.props.endDate;
  }

  public get isAssigned(): boolean {
    return this.props.assignedPersonId != null;
  }

  public get isAvailable(): boolean {
    return this.props.assignedPersonId == null;
  }

  public get isWorking(): boolean {
    return this.props.startDate != null && this.props.endDate == null;
  }

  public assign(personId: string): void {
    this.props.assignedPersonId = personId;
    this.props.startDate = new Date();
    this.props.endDate = null;
  }

  public return(): void {
    this.props.lastWorkedByPersonId = this.props.assignedPersonId;
    this.props.assignedPersonId = null;
    this.props.endDate = new Date();
  }

  public transfer(newPersonId: string): void {
    this.props.lastWorkedByPersonId = this.props.assignedPersonId;
    this.props.assignedPersonId = newPersonId;
  }
}
