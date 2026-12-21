import { Entity } from "@/core/shared/entities/entity";

export interface TokenProps {
  id: string;
  token: string;
  type: "OWNER_ONBOARDING" | "INVITE";
  organizationId: string | null;
  role: "member" | "admin" | "owner";
  createdByPersonId: string;
  personId: string | null;
  expiresAt: Date;
  usedAt: Date | null;
  usedByPersonId: string | null;
  createdAt: Date;
}

export class Token extends Entity<TokenProps> {
  private constructor(props: TokenProps) {
    super(props);
  }

  public static create(props: TokenProps): Token {
    return new Token(props);
  }

  public static fromDatabase(row: Record<string, unknown>): Token {
    return new Token({
      id: row.id as string,
      token: row.token as string,
      type: row.type as "OWNER_ONBOARDING" | "INVITE",
      organizationId: row.organizationId as string | null,
      role: row.role as "member" | "admin" | "owner",
      createdByPersonId: row.createdByPersonId as string,
      personId: row.personId as string | null,
      expiresAt: row.expiresAt as Date,
      usedAt: row.usedAt as Date | null,
      usedByPersonId: row.usedByPersonId as string | null,
      createdAt: row.createdAt as Date,
    });
  }

  public get token(): string {
    return this.props.token;
  }

  public get type(): "OWNER_ONBOARDING" | "INVITE" {
    return this.props.type;
  }

  public get organizationId(): string | null {
    return this.props.organizationId;
  }

  public get role(): "member" | "admin" | "owner" {
    return this.props.role;
  }

  public get createdByPersonId(): string {
    return this.props.createdByPersonId;
  }

  public get personId(): string | null {
    return this.props.personId;
  }

  public get expiresAt(): Date {
    return this.props.expiresAt;
  }

  public get usedAt(): Date | null {
    return this.props.usedAt;
  }

  public get usedByPersonId(): string | null {
    return this.props.usedByPersonId;
  }

  public get isExpired(): boolean {
    return new Date() > this.props.expiresAt;
  }

  public get isUsed(): boolean {
    return this.props.usedAt !== null;
  }

  public get isValid(): boolean {
    return !this.isExpired && !this.isUsed;
  }

  public get canCreateOrganization(): boolean {
    return this.props.type === "INVITE" && this.props.organizationId === null;
  }

  public get canJoinOrganization(): boolean {
    return this.props.organizationId !== null;
  }

  public markAsUsed(personId: string): void {
    this.props.usedAt = new Date();
    this.props.usedByPersonId = personId;
  }
}
