import type { Token } from "../entities/token";
import type { TokenRepository } from "../repositories/token.repository";

export class TokenService {
  constructor(private readonly tokenRepository: TokenRepository) {}

  async validateToken(token: string): Promise<Token | null> {
    return this.tokenRepository.findValidByToken(token);
  }

  async createToken(
    createdByPersonId: string,
    role: "member" | "admin" | "owner",
    organizationId?: string,
  ): Promise<Token> {
    const { Token: TokenEntity } = await import("../entities/token");

    const tokenValue = this.tokenRepository.generateToken();
    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 72); // 72 horas (3 dias)

    const token = TokenEntity.create({
      id: crypto.randomUUID(),
      token: tokenValue,
      type: organizationId ? "OWNER_ONBOARDING" : "INVITE",
      organizationId: organizationId ?? null,
      role,
      createdByPersonId,
      personId: null,
      expiresAt,
      usedAt: null,
      usedByPersonId: null,
      createdAt: new Date(),
    });

    return this.tokenRepository.save(token);
  }

  async getTokensByCreator(personId: string): Promise<Token[]> {
    return this.tokenRepository.findByCreatedByPersonId(personId);
  }
}
