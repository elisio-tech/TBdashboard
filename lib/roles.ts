export const roles = {
  ADMIN: "admin",
  DOCTOR: "doctor",
  NURSE: "nurse",
  LAB: "lab",
  MANAGER: "manager",
} as const;

export type UserRole = (typeof roles)[keyof typeof roles];
