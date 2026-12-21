import type { Repository } from "@/core/shared/repositories/repository";
import type { User } from "../entities/user";

export interface UserRepository extends Repository<User> {
  findByEmail(email: string): Promise<User | null>;
  findAll(): Promise<User[]>;
  findBanned(): Promise<User[]>;
}
