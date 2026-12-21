import type { Repository } from "@/core/shared/repositories/repository";
import type { Token } from "../entities/token";

export interface TokenRepository extends Repository<Token> {
  findByToken(token: string): Promise<Token | null>;
  findValidByToken(token: string): Promise<Token | null>;
  findByCreatedByPersonId(personId: string): Promise<Token[]>;
  generateToken(): string;
}
