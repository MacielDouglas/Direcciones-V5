import type { UserRepository } from "../repositories/user.repository";
import type { User } from "../entities/user";

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  async getUser(id: string): Promise<User | null> {
    return this.userRepository.findById(id);
  }

  async getUserByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  async banUser(id: string, reason: string, expiresAt?: Date): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new Error("User not found");
    user.ban(reason, expiresAt);
    await this.userRepository.save(user);
  }

  async unbanUser(id: string): Promise<void> {
    const user = await this.userRepository.findById(id);
    if (!user) throw new Error("User not found");
    user.unban();
    await this.userRepository.save(user);
  }
}
