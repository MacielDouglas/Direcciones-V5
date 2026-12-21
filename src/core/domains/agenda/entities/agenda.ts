import { Entity } from "@/core/shared/entities/entity";

export interface AgendaEventProps {
  id: string;
  organizationId: string;
  date: Date;
  time?: string | null;
  conductorPersonId?: string | null;
  saida?: string | null;
  tipo?: string | null;
  territorio?: string | null;
  info?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export class AgendaEvent extends Entity<AgendaEventProps> {
  private constructor(props: AgendaEventProps) {
    super(props);
  }

  public static create(props: AgendaEventProps): AgendaEvent {
    return new AgendaEvent(props);
  }

  public static fromDatabase(row: Record<string, unknown>): AgendaEvent {
    return new AgendaEvent({
      id: row.id as string,
      organizationId: row.organizationId as string,
      date: row.date as Date,
      time: row.time as string | null,
      conductorPersonId: row.conductorPersonId as string | null,
      saida: row.saida as string | null,
      tipo: row.tipo as string | null,
      territorio: row.territorio as string | null,
      info: row.info as string | null,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
    });
  }

  public get organizationId(): string {
    return this.props.organizationId;
  }

  public get date(): Date {
    return this.props.date;
  }

  public get time(): string | null | undefined {
    return this.props.time;
  }

  public get conductorPersonId(): string | null | undefined {
    return this.props.conductorPersonId;
  }

  public get saida(): string | null | undefined {
    return this.props.saida;
  }

  public get tipo(): string | null | undefined {
    return this.props.tipo;
  }

  public get territorio(): string | null | undefined {
    return this.props.territorio;
  }

  public get info(): string | null | undefined {
    return this.props.info;
  }

  public get isToday(): boolean {
    const today = new Date();
    return (
      this.props.date.getFullYear() === today.getFullYear() &&
      this.props.date.getMonth() === today.getMonth() &&
      this.props.date.getDate() === today.getDate()
    );
  }

  public get isPast(): boolean {
    return this.props.date < new Date();
  }

  public assignConductor(personId: string): void {
    this.props.conductorPersonId = personId;
  }
}

export interface AgendaFieldOptionProps {
  id: string;
  organizationId: string;
  field: string;
  value: string;
  createdAt: Date;
}

export class AgendaFieldOption extends Entity<AgendaFieldOptionProps> {
  private constructor(props: AgendaFieldOptionProps) {
    super(props);
  }

  public static create(props: AgendaFieldOptionProps): AgendaFieldOption {
    return new AgendaFieldOption(props);
  }

  public static fromDatabase(row: Record<string, unknown>): AgendaFieldOption {
    return new AgendaFieldOption({
      id: row.id as string,
      organizationId: row.organizationId as string,
      field: row.field as string,
      value: row.value as string,
      createdAt: row.createdAt as Date,
    });
  }

  public get organizationId(): string {
    return this.props.organizationId;
  }

  public get field(): string {
    return this.props.field;
  }

  public get value(): string {
    return this.props.value;
  }
}
