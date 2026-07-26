export const roles = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  NURSE: "nurse",
  LAB: "lab",
  MANAGER: "manager",
} as const;

export type UserRole = keyof typeof roles;
