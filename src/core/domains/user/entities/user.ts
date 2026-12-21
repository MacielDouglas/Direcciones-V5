import { Entity } from "@/core/shared/entities/entity";

export interface UserProps {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  emailVerified: boolean;
  role?: string | null;
  isSuperUser: boolean;
  banned: boolean;
  banReason?: string | null;
  banExpires?: Date | null;
  theme?: string | null;
  language: string;
  createdAt: Date;
  updatedAt: Date;
}

export class User extends Entity<UserProps> {
  private constructor(props: UserProps) {
    super(props);
  }

  public static create(props: UserProps): User {
    return new User(props);
  }

  public static fromDatabase(row: Record<string, unknown>): User {
    return new User({
      id: row.id as string,
      name: row.name as string,
      email: row.email as string,
      image: row.image as string | null,
      emailVerified: row.emailVerified as boolean,
      role: row.role as string | null,
      isSuperUser: row.isSuperUser as boolean,
      banned: row.banned as boolean,
      banReason: row.banReason as string | null,
      banExpires: row.banExpires as Date | null,
      theme: row.theme as string | null,
      language: row.language as string,
      createdAt: row.createdAt as Date,
      updatedAt: row.updatedAt as Date,
    });
  }

  public get name(): string {
    return this.props.name;
  }

  public get email(): string {
    return this.props.email;
  }

  public get image(): string | null | undefined {
    return this.props.image;
  }

  public get emailVerified(): boolean {
    return this.props.emailVerified;
  }

  public get role(): string | null | undefined {
    return this.props.role;
  }

  public get isSuperUser(): boolean {
    return this.props.isSuperUser;
  }

  public get banned(): boolean {
    return this.props.banned;
  }

  public get banReason(): string | null | undefined {
    return this.props.banReason;
  }

  public get banExpires(): Date | null | undefined {
    return this.props.banExpires;
  }

  public get theme(): string | null | undefined {
    return this.props.theme;
  }

  public get language(): string {
    return this.props.language;
  }

  public get isActive(): boolean {
    if (!this.props.banned) return true;
    if (!this.props.banExpires) return false;
    return new Date() < this.props.banExpires;
  }

  public ban(reason: string, expiresAt?: Date): void {
    this.props.banned = true;
    this.props.banReason = reason;
    this.props.banExpires = expiresAt ?? null;
  }

  public unban(): void {
    this.props.banned = false;
    this.props.banReason = null;
    this.props.banExpires = null;
  }

  public updateTheme(theme: string): void {
    this.props.theme = theme;
  }

  public updateLanguage(language: string): void {
    this.props.language = language;
  }
}
