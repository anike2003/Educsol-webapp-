export const ROLES = {
  SUPER_ADMIN: 'SUPER_ADMIN',
  SCHOOL_ADMIN: 'SCHOOL_ADMIN',
  TEACHER_ADMIN: 'TEACHER_ADMIN',
} as const;

export type Role = typeof ROLES[keyof typeof ROLES];
