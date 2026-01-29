export const USER_API = {
    // Auth Coordination
    AUTH_COORDINATE: '/api/auth-coordination/create-user/',
    AUTH_COORDINATE_HEALTH: '/api/auth-coordination/user/{user_id}/',

    // School Service Cache Endpoints
    STUDENTS: '/api/schools/students_cache/',
    TEACHERS: '/api/schools/teachers_cache/',
    GUARDIANS: '/api/schools/users_cache/', // Filter by user_type=guardian
    ADMINS: '/api/schools/admins_cache/',
    USERS_CACHE: '/api/schools/users_cache/', // All users (teachers, guardians, admins)
}
