import type { User } from "@/types/domain";

export interface DemoAccount {
  readonly userId: string;
  readonly name: string;
  readonly username: string;
  readonly password: string;
  readonly role: "owner" | "cashier";
  readonly roleLabel: string;
}

/**
 * DEMO ONLY: Static prototype accounts stored in memory.
 * Front-end authentication is for prototype demonstration only and NOT security.
 */
export const DEMO_ACCOUNTS: readonly DemoAccount[] = [
  {
    userId: "usr-owner-1",
    name: "Andi Setiawan",
    username: "pemilik",
    password: "demo123",
    role: "owner",
    roleLabel: "Pemilik",
  },
  {
    userId: "usr-cashier-1",
    name: "Budi Pratama",
    username: "kasir1",
    password: "demo123",
    role: "cashier",
    roleLabel: "Kasir",
  },
  {
    userId: "usr-cashier-2",
    name: "Deni Kurniawan",
    username: "kasir2",
    password: "demo123",
    role: "cashier",
    roleLabel: "Kasir",
  },
] as const;

export const DEMO_DEFAULT_CASHIER_PASSWORD = "demo123";

export function createSeedUsers(): User[] {
  return DEMO_ACCOUNTS.map((acc) => ({
    id: acc.userId,
    name: acc.name,
    username: acc.username,
    role: acc.role,
    active: true,
  }));
}
