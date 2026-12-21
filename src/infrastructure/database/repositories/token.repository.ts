import { eq } from "drizzle-orm";
import { Token } from "@/core/domains/token/entities/token";
import type { TokenRepository } from "@/core/domains/token/repositories/token.repository";
import { db } from "@/infrastructure/database/client";
import { inviteToken } from "@/infrastructure/database/schema";

const TOKEN_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export class DrizzleTokenRepository implements TokenRepository {
  async findById(id: string): Promise<Token | null> {
    const rows = await db.select().from(inviteToken).where(eq(inviteToken.id, id)).limit(1);
    if (rows.length === 0) return null;
    return Token.fromDatabase(rows[0]);
  }

  async save(entity: Token): Promise<Token> {
    const rows = await db
      .insert(inviteToken)
      .values({
        id: entity.id,
        token: entity.token,
        type: entity.type,
        organizationId: entity.organizationId,
        role: entity.role,
        createdByPersonId: entity.createdByPersonId,
        personId: entity.personId,
        expiresAt: entity.expiresAt,
        usedAt: entity.usedAt,
        usedByPersonId: entity.usedByPersonId,
      })
      .onConflictDoUpdate({
        target: inviteToken.id,
        set: {
          token: entity.token,
          type: entity.type,
          organizationId: entity.organizationId,
          role: entity.role,
          personId: entity.personId,
          expiresAt: entity.expiresAt,
          usedAt: entity.usedAt,
          usedByPersonId: entity.usedByPersonId,
        },
      })
      .returning();
    return Token.fromDatabase(rows[0]);
  }

  async delete(id: string): Promise<void> {
    await db.delete(inviteToken).where(eq(inviteToken.id, id));
  }

  async findByToken(token: string): Promise<Token | null> {
    const rows = await db.select().from(inviteToken).where(eq(inviteToken.token, token)).limit(1);
    if (rows.length === 0) return null;
    return Token.fromDatabase(rows[0]);
  }

  async findValidByToken(token: string): Promise<Token | null> {
    const found = await this.findByToken(token);
    if (!found) return null;
    if (!found.isValid) return null;
    return found;
  }

  async findByCreatedByPersonId(personId: string): Promise<Token[]> {
    const rows = await db
      .select()
      .from(inviteToken)
      .where(eq(inviteToken.createdByPersonId, personId));
    return rows.map((row) => Token.fromDatabase(row));
  }

  generateToken(): string {
    let result = "";
    const array = new Uint8Array(9);
    crypto.getRandomValues(array);
    for (let i = 0; i < 9; i++) {
      result += TOKEN_CHARS[array[i] % TOKEN_CHARS.length];
    }
    return result;
  }
}
