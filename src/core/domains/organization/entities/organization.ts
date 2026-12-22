import { Entity } from "@/core/shared/entities/entity";

export interface OrganizationProps {
  id: string;
  name: string;
  slug: string;
  logo?: string | null;
  metadata?: string | null;
  createdAt: Date;
}

export class Organization extends Entity<OrganizationProps> {
  private constructor(props: OrganizationProps) {
    super(props);
  }

  public static create(props: OrganizationProps): Organization {
    return new Organization(props);
  }

  public static fromDatabase(row: Record<string, unknown>): Organization {
    return new Organization({
      id: row.id as string,
      name: row.name as string,
      slug: row.slug as string,
      logo: row.logo as string | null,
      metadata: row.metadata as string | null,
      createdAt: row.createdAt as Date,
    });
  }

  public get name(): string {
    return this.props.name;
  }

  public get slug(): string {
    return this.props.slug;
  }

  public get logo(): string | null | undefined {
    return this.props.logo;
  }

  public get metadata(): string | null | undefined {
    return this.props.metadata;
  }

  public updateName(name: string): void {
    this.props.name = name;
  }

  public updateLogo(logo: string | null): void {
    this.props.logo = logo;
  }

  public get id(): string {
    return this.props.id as string;
  }
}
