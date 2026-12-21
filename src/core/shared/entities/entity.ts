export interface EntityProps {
  id?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export abstract class Entity<T extends EntityProps> {
  protected readonly _id?: string;
  protected readonly _createdAt?: Date;
  protected readonly _updatedAt?: Date;
  protected props: T;

  constructor(props: T) {
    this.props = props;
    this._id = props.id;
    this._createdAt = props.createdAt;
    this._updatedAt = props.updatedAt;
  }

  get id(): string | undefined {
    return this._id;
  }

  get createdAt(): Date | undefined {
    return this._createdAt;
  }

  get updatedAt(): Date | undefined {
    return this._updatedAt;
  }

  public equals(other?: Entity<T>): boolean {
    if (!other || !this._id || !other._id) return false;
    return this._id === other._id;
  }
}
