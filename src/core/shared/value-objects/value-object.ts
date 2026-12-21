export interface ValueObjectProps {
  readonly value: unknown;
}

export abstract class ValueObject<T extends ValueObjectProps> {
  protected readonly value: T;

  constructor(value: T) {
    this.value = Object.freeze(value);
  }

  public equals(other?: ValueObject<T>): boolean {
    if (!other) return false;
    return JSON.stringify(this.value) === JSON.stringify(other.value);
  }
}
