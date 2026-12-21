import { Entity } from "@/core/shared/entities/entity";

export interface SurveyProps {
  id: string;
  organizationId: string;
  createdAt: Date;
  updatedAt: Date;
}

export class Survey extends Entity<SurveyProps> {
  private constructor(props: SurveyProps) {
    super(props);
  }

  public static create(props: SurveyProps): Survey {
    return new Survey(props);
  }

  public static fromDatabase(row: Record<string, unknown>): Survey {
    return new Survey({
      id: row.id as string,
      organizationId: row.organizationId as string,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
    });
  }

  public get organizationId(): string {
    return this.props.organizationId;
  }
}

export interface SurveyPinProps {
  id: string;
  surveyId: string;
  latitude: number;
  longitude: number;
  status: PinStatus;
  createdByPersonId?: string | null;
  confirmedByPersonId?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export type PinStatus = "PENDING" | "SUGGESTED" | "CONFIRMED" | "CANCELLED";

export class SurveyPin extends Entity<SurveyPinProps> {
  private constructor(props: SurveyPinProps) {
    super(props);
  }

  public static create(props: SurveyPinProps): SurveyPin {
    return new SurveyPin(props);
  }

  public static fromDatabase(row: Record<string, unknown>): SurveyPin {
    return new SurveyPin({
      id: row.id as string,
      surveyId: row.surveyId as string,
      latitude: row.latitude as number,
      longitude: row.longitude as number,
      status: row.status as PinStatus,
      createdByPersonId: row.createdByPersonId as string | null,
      confirmedByPersonId: row.confirmedByPersonId as string | null,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
    });
  }

  public get surveyId(): string {
    return this.props.surveyId;
  }

  public get latitude(): number {
    return this.props.latitude;
  }

  public get longitude(): number {
    return this.props.longitude;
  }

  public get status(): PinStatus {
    return this.props.status;
  }

  public get coordinates(): { latitude: number; longitude: number } {
    return { latitude: this.props.latitude, longitude: this.props.longitude };
  }

  public confirm(personId: string): void {
    this.props.status = "CONFIRMED";
    this.props.confirmedByPersonId = personId;
  }

  public cancel(): void {
    this.props.status = "CANCELLED";
  }

  public suggest(personId: string): void {
    this.props.status = "SUGGESTED";
    this.props.createdByPersonId = personId;
  }

  public get isPending(): boolean {
    return this.props.status === "PENDING";
  }

  public get isConfirmed(): boolean {
    return this.props.status === "CONFIRMED";
  }

  public get isCancelled(): boolean {
    return this.props.status === "CANCELLED";
  }
}
