import { Entity } from "@/core/shared/entities/entity";

export interface AddressProps {
  id: string;
  type: string;
  street: string;
  number: string;
  neighborhood: string;
  city: string;
  latitude?: number | null;
  longitude?: number | null;
  image?: string | null;
  info?: string | null;
  businessName?: string | null;
  active: boolean;
  confirmed: boolean;
  organizationId: string;
  personChanged: boolean;
  noVisits: boolean;
  createdByPersonId?: string | null;
  updatedByPersonId?: string | null;
  cardId?: string | null;
  createdAt: Date;
  updatedAt: Date;
  pendingDeletion: boolean;
  pendingDeletionAt?: Date | null;
  pendingDeletionByPersonId?: string | null;
  pendingDeletionReason?: string | null;
}

export class Address extends Entity<AddressProps> {
  private constructor(props: AddressProps) {
    super(props);
  }

  public static create(props: AddressProps): Address {
    return new Address(props);
  }

  public static fromDatabase(row: Record<string, unknown>): Address {
    return new Address({
      id: row.id as string,
      type: row.type as string,
      street: row.street as string,
      number: row.number as string,
      neighborhood: row.neighborhood as string,
      city: row.city as string,
      latitude: row.latitude as number | null,
      longitude: row.longitude as number | null,
      image: row.image as string | null,
      info: row.info as string | null,
      businessName: row.businessName as string | null,
      active: row.active as boolean,
      confirmed: row.confirmed as boolean,
      organizationId: row.organizationId as string,
      personChanged: row.personChanged as boolean,
      noVisits: row.noVisits as boolean,
      createdByPersonId: row.createdByPersonId as string | null,
      updatedByPersonId: row.updatedByPersonId as string | null,
      cardId: row.cardId as string | null,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
      pendingDeletion: row.pendingDeletion as boolean,
      pendingDeletionAt: row.pendingDeletionAt as Date | null,
      pendingDeletionByPersonId: row.pendingDeletionByPersonId as string | null,
      pendingDeletionReason: row.pendingDeletionReason as string | null,
    });
  }

  public get type(): string {
    return this.props.type;
  }

  public get street(): string {
    return this.props.street;
  }

  public get number(): string {
    return this.props.number;
  }

  public get neighborhood(): string {
    return this.props.neighborhood;
  }

  public get city(): string {
    return this.props.city;
  }

  public get latitude(): number | null | undefined {
    return this.props.latitude;
  }

  public get longitude(): number | null | undefined {
    return this.props.longitude;
  }

  public get image(): string | null | undefined {
    return this.props.image;
  }

  public get info(): string | null | undefined {
    return this.props.info;
  }

  public get businessName(): string | null | undefined {
    return this.props.businessName;
  }

  public get organizationId(): string {
    return this.props.organizationId;
  }

  public get personChanged(): boolean {
    return this.props.personChanged;
  }

  public get noVisits(): boolean {
    return this.props.noVisits;
  }

  public get createdByPersonId(): string | null | undefined {
    return this.props.createdByPersonId;
  }

  public get updatedByPersonId(): string | null | undefined {
    return this.props.updatedByPersonId;
  }

  public get cardId(): string | null | undefined {
    return this.props.cardId;
  }

  public get pendingDeletionAt(): Date | null | undefined {
    return this.props.pendingDeletionAt;
  }

  public get pendingDeletionByPersonId(): string | null | undefined {
    return this.props.pendingDeletionByPersonId;
  }

  public get pendingDeletionReason(): string | null | undefined {
    return this.props.pendingDeletionReason;
  }

  public get fullAddress(): string {
    return `${this.props.street}, ${this.props.number} - ${this.props.neighborhood}, ${this.props.city}`;
  }

  public get isActive(): boolean {
    return this.props.active;
  }

  public get isConfirmed(): boolean {
    return this.props.confirmed;
  }

  public get hasPendingDeletion(): boolean {
    return this.props.pendingDeletion;
  }

  public deactivate(): void {
    this.props.active = false;
  }

  public activate(): void {
    this.props.active = true;
  }

  public confirm(): void {
    this.props.confirmed = true;
  }

  public requestDeletion(personId: string, reason: string): void {
    this.props.pendingDeletion = true;
    this.props.pendingDeletionAt = new Date();
    this.props.pendingDeletionByPersonId = personId;
    this.props.pendingDeletionReason = reason;
  }

  public cancelDeletion(): void {
    this.props.pendingDeletion = false;
    this.props.pendingDeletionAt = null;
    this.props.pendingDeletionByPersonId = null;
    this.props.pendingDeletionReason = null;
  }

  public get coordinates(): { latitude: number; longitude: number } | null {
    if (this.props.latitude == null || this.props.longitude == null) return null;
    return { latitude: this.props.latitude, longitude: this.props.longitude };
  }
}
