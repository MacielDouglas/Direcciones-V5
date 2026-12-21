export abstract class DomainError extends Error {
  public abstract readonly code: string;

  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}

export class NotFoundError extends DomainError {
  public readonly code = "NOT_FOUND";

  constructor(entity: string, id: string) {
    super(`${entity} with id ${id} not found`);
  }
}

export class ValidationError extends DomainError {
  public readonly code = "VALIDATION_ERROR";
}

export class ConflictError extends DomainError {
  public readonly code = "CONFLICT";
}

export class UnauthorizedError extends DomainError {
  public readonly code = "UNAUTHORIZED";
}
