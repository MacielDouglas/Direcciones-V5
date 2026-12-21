import { Entity } from "@/core/shared/entities/entity";

export interface PersonProps {
  id: string;
  organizationId?: string | null;
  userId?: string | null;
  name: string;
  role?: string | null;
  lastActiveAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

export type PersonRole = "member" | "admin" | "owner";

export class Person extends Entity<PersonProps> {
  private constructor(props: PersonProps) {
    super(props);
  }

  public static create(props: PersonProps): Person {
    return new Person(props);
  }

  public static fromDatabase(row: Record<string, unknown>): Person {
    return new Person({
      id: row.id as string,
      organizationId: row.organizationId as string | null,
      userId: row.userId as string | null,
      name: row.name as string,
      role: row.role as string | null,
      lastActiveAt: row.lastActiveAt as Date,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
    });
  }

  public get organizationId(): string | null | undefined {
    return this.props.organizationId;
  }

  public get userId(): string | null | undefined {
    return this.props.userId;
  }

  public get name(): string {
    return this.props.name;
  }

  public get role(): string | null | undefined {
    return this.props.role;
  }

  public get lastActiveAt(): Date {
    return this.props.lastActiveAt;
  }

  public get isOwner(): boolean {
    return this.props.role === "owner";
  }

  public get isAdmin(): boolean {
    return this.props.role === "admin";
  }

  public get isMember(): boolean {
    return this.props.role === "member";
  }

  public promote(toRole: PersonRole): void {
    this.props.role = toRole;
  }

  public demote(): void {
    this.props.role = "member";
  }

  public touch(): void {
    this.props.lastActiveAt = new Date();
  }
}
