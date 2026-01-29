    import { Role, ROLES } from './roles';

    export interface NavigationLink {
    name: string;
    href: string;
    roles: Role[];
    }

    export const NAVIGATION: NavigationLink[] = [
    // ===== CORE =====
    {
        name: 'Dashboard',
        href: '/dashboard',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN, ROLES.TEACHER_ADMIN],
    },

    // ===== ACADEMIC =====
    {
        name: 'Schools',
        href: '/dashboard/schools',
        roles: [ROLES.SUPER_ADMIN],
    },
    {
        name: 'Students',
        href: '/dashboard/students',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Teachers',
        href: '/dashboard/teachers',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Classes',
        href: '/dashboard/classes',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Subjects',
        href: '/dashboard/subjects',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Assignments',
        href: '/dashboard/assignment',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN, ROLES.TEACHER_ADMIN],
    },
    {
        name: 'Lesson Notes',
        href: '/dashboard/lesson-notes',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN, ROLES.TEACHER_ADMIN],
    },
    {
        name: 'Academic Calendar',
        href: '/dashboard/calendar',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },

    // ===== RESULTS =====
    {
        name: 'Results',
        href: '/dashboard/result',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN, ROLES.TEACHER_ADMIN],
    },
    {
        name: 'Grade Settings',
        href: '/dashboard/grades',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Analytics',
        href: '/dashboard/analytics',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },

    // ===== FINANCIAL =====
    {
        name: 'Payments',
        href: '/dashboard/payment',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Fees',
        href: '/dashboard/fees',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'Transactions',
        href: '/dashboard/transactions',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },

    // ===== ADMIN =====
    {
        name: 'Users',
        href: '/dashboard/users',
        roles: [ROLES.SUPER_ADMIN, ROLES.SCHOOL_ADMIN],
    },
    {
        name: 'School Settings',
        href: '/dashboard/settings',
        roles: [ROLES.SCHOOL_ADMIN],
    },
];
