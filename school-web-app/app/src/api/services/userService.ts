import { userClient } from "../clients/userClient";
import { USER_API } from "../endpoints/userEndpoints";

// --- Types ---
export interface UserType {
  id: string;
  first_name: string;
  last_name: string;
  middle_name?: string | null;
  phone?: string | null;
  email?: string | null;
  user_type: "TEACHER" | "GUARDIAN" | "ADMIN" | "SUPER_ADMIN" | "STUDENT";
  created_at: string;
  updated_at: string;
  student_profile?: string;
  teacher_profile?: string;
  admin_profile?: string;
  guardian_profile?: string;
}

export interface CreateUserPayload {
  first_name: string;
  last_name: string;
  middle_name?: string | null;
  phone?: string | null;
  email?: string | null;
  user_type: "TEACHER" | "GUARDIAN" | "ADMIN" | "SUPER_ADMIN" | "STUDENT";
  created_at: string;
}

export interface UserCountResponse {
  users_count: number;
  admin_count: number;
  student_count: number;
  teacher_count: number;
  guardian_count: number;
}

// Helper function to get the correct endpoint based on user type
const getUserEndpoint = (userType: string) => {
  switch (userType) {
    case 'STUDENT':
      return USER_API.STUDENTS;
    case 'TEACHER':
      return USER_API.TEACHERS;
    case 'GUARDIAN':
      return USER_API.GUARDIANS;
    case 'ADMIN':
    case 'SUPER_ADMIN':
      return USER_API.ADMINS;
    default:
      throw new Error(`Invalid user type: ${userType}`);
  }
};

// Helper function to map school-service response to UserType
const mapToUserType = (data: any, userType: "STUDENT" | "TEACHER" | "GUARDIAN" | "ADMIN" | "SUPER_ADMIN"): UserType | null => {
  // For students, teachers, and admins, user_cache is nested in the response
  // For guardians from users_cache, the data itself is the user_cache
  const userCache = data.user_cache || data;
  
  if (!userCache || !userCache.id) {
    return null;
  }

  // Normalize user_type from backend format (lowercase) to frontend format (uppercase)
  const normalizedUserType = userType.toUpperCase() as "STUDENT" | "TEACHER" | "GUARDIAN" | "ADMIN" | "SUPER_ADMIN";

  return {
    id: userCache.id,
    first_name: userCache.first_name || '',
    last_name: userCache.last_name || '',
    middle_name: userCache.middle_name || null,
    phone: userCache.phone || null,
    email: userCache.email || null,
    user_type: normalizedUserType,
    created_at: userCache.created_at || data.created_at || new Date().toISOString(),
    updated_at: userCache.updated_at || data.updated_at || new Date().toISOString(),
    student_profile: userType === 'STUDENT' ? data.id : undefined,
    teacher_profile: userType === 'TEACHER' ? data.id : undefined,
    admin_profile: userType === 'ADMIN' || userType === 'SUPER_ADMIN' ? data.id : undefined,
    guardian_profile: userType === 'GUARDIAN' ? data.id : undefined,
  };
};

// List all users - fetch from school-service cache endpoints
export const fetchUsersList = async (): Promise<UserType[]> => {
  try {
    console.log('Fetching users from school-service...');
    const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
    console.log('Using token:', token ? `${token.substring(0, 20)}...` : 'No token');
    
    const [studentsRes, teachersRes, usersCacheRes, adminsRes] = await Promise.all([
      userClient.get(USER_API.STUDENTS).catch((err) => {
        console.error('Error fetching students:', err);
        console.error('Error details:', {
          message: err.message,
          status: err.response?.status,
          statusText: err.response?.statusText,
          data: err.response?.data,
        });
        return { data: [] };
      }),
      userClient.get(USER_API.TEACHERS).catch((err) => {
        console.error('Error fetching teachers:', err);
        console.error('Error details:', {
          message: err.message,
          status: err.response?.status,
          statusText: err.response?.statusText,
          data: err.response?.data,
        });
        return { data: [] };
      }),
      userClient.get(USER_API.USERS_CACHE).catch((err) => {
        console.error('Error fetching users_cache:', err);
        console.error('Error details:', {
          message: err.message,
          status: err.response?.status,
          statusText: err.response?.statusText,
          data: err.response?.data,
        });
        return { data: [] };
      }),
      userClient.get(USER_API.ADMINS).catch((err) => {
        console.error('Error fetching admins:', err);
        console.error('Error details:', {
          message: err.message,
          status: err.response?.status,
          statusText: err.response?.statusText,
          data: err.response?.data,
        });
        return { data: [] };
      }),
    ]);

    console.log('Students response:', studentsRes.data);
    console.log('Teachers response:', teachersRes.data);
    console.log('Users cache response:', usersCacheRes.data);
    console.log('Admins response:', adminsRes.data);

    // Helper to extract array from response (handles paginated responses)
    const extractArray = (data: any): any[] => {
      if (Array.isArray(data)) {
        return data;
      }
      // Handle paginated response (Django REST framework)
      if (data && Array.isArray(data.results)) {
        return data.results;
      }
      // Handle nested data
      if (data && Array.isArray(data.data)) {
        return data.data;
      }
      return [];
    };

    const allUsers: UserType[] = [];

    // Map students (StudentsCache has nested user_cache)
    const students = extractArray(studentsRes.data);
    if (students.length > 0) {
      console.log(`Found ${students.length} students`);
      students.forEach((student: any) => {
        const mapped = mapToUserType(student, 'STUDENT');
        if (mapped) allUsers.push(mapped);
      });
    } else {
      console.warn('No students found or invalid format:', studentsRes.data);
    }

    // Map teachers (TeachersCache has nested user_cache)
    const teachers = extractArray(teachersRes.data);
    if (teachers.length > 0) {
      console.log(`Found ${teachers.length} teachers`);
      teachers.forEach((teacher: any) => {
        const mapped = mapToUserType(teacher, 'TEACHER');
        if (mapped) allUsers.push(mapped);
      });
    } else {
      console.warn('No teachers found or invalid format:', teachersRes.data);
    }

    // Map guardians from users_cache (filter by user_type='guardian')
    const usersCache = extractArray(usersCacheRes.data);
    if (usersCache.length > 0) {
      const guardians = usersCache.filter((user: any) => user.user_type === 'guardian');
      console.log(`Found ${guardians.length} guardians`);
      guardians.forEach((guardian: any) => {
        const mapped = mapToUserType(guardian, 'GUARDIAN');
        if (mapped) allUsers.push(mapped);
      });
    } else {
      console.warn('No users_cache found or invalid format:', usersCacheRes.data);
    }

    // Map admins (AdminsCache has nested user_cache)
    const admins = extractArray(adminsRes.data);
    if (admins.length > 0) {
      console.log(`Found ${admins.length} admins`);
      admins.forEach((admin: any) => {
        const mapped = mapToUserType(admin, 'ADMIN');
        if (mapped) allUsers.push(mapped);
      });
    } else {
      console.warn('No admins found or invalid format:', adminsRes.data);
    }

    console.log(`Total users mapped: ${allUsers.length}`);
    return allUsers;
  } catch (error) {
    console.error('Error fetching users:', error);
    return [];
  }
};

// Create a new user - route to the appropriate endpoint based on user type
export const createUser = async (data: CreateUserPayload): Promise<UserType> => {
  const endpoint = getUserEndpoint(data.user_type);
  const response = await userClient.post(endpoint, data);
  return { ...response.data, user_type: data.user_type };
};

// Get user by ID - try different endpoints based on school-service structure
export const fetchUserById = async (id: string): Promise<UserType> => {
  // Try each endpoint to find the user
  const endpoints = [
    { url: USER_API.STUDENTS, type: 'STUDENT' as const },
    { url: USER_API.TEACHERS, type: 'TEACHER' as const },
    { url: USER_API.USERS_CACHE, type: 'GUARDIAN' as const }, // Will filter by user_type
    { url: USER_API.ADMINS, type: 'ADMIN' as const },
  ];

  for (const { url, type } of endpoints) {
    try {
      // Django REST framework uses trailing slash and ID in path
      const urlWithId = url.endsWith('/') ? `${url}${id}/` : `${url}/${id}/`;
      const response = await userClient.get(urlWithId);
      const data = response.data;
      
      // For guardians, check if user_type matches
      if (type === 'GUARDIAN' && data.user_type !== 'guardian') {
        continue;
      }
      
      const mapped = mapToUserType(data, type);
      if (mapped) {
        return mapped;
      }
    } catch (error: unknown) {
      // Continue to next endpoint if user not found
      continue;
    }
  }
  
  throw new Error(`User with ID ${id} not found`);
};

// Update user by ID (PATCH) - route to the appropriate endpoint
export const updateUser = async (id: string, data: Partial<CreateUserPayload>): Promise<UserType> => {
  // First, we need to get the user to determine their type
  const user = await fetchUserById(id);
  const endpoint = getUserEndpoint(user.user_type);
  const response = await userClient.patch(`${endpoint}/${id}`, data);
  return response.data;
};

// Delete user by ID - route to the appropriate endpoint
export const deleteUser = async (id: string): Promise<void> => {
  // First, we need to get the user to determine their type
  const user = await fetchUserById(id);
  const endpoint = getUserEndpoint(user.user_type);
  await userClient.delete(`${endpoint}/${id}`);
};

// Get user counts for a school
export const fetchUserCounts = async (): Promise<UserCountResponse> => {
  try {
    const [studentsRes, teachersRes, usersCacheRes, adminsRes] = await Promise.all([
      userClient.get(USER_API.STUDENTS).catch(() => ({ data: [] })),
      userClient.get(USER_API.TEACHERS).catch(() => ({ data: [] })),
      userClient.get(USER_API.USERS_CACHE).catch(() => ({ data: [] })),
      userClient.get(USER_API.ADMINS).catch(() => ({ data: [] })),
    ]);

    const students = Array.isArray(studentsRes.data) ? studentsRes.data : [];
    const teachers = Array.isArray(teachersRes.data) ? teachersRes.data : [];
    const admins = Array.isArray(adminsRes.data) ? adminsRes.data : [];
    const guardians = Array.isArray(usersCacheRes.data) 
      ? usersCacheRes.data.filter((user: any) => user.user_type === 'guardian')
      : [];

    return {
      users_count: students.length + teachers.length + guardians.length + admins.length,
      student_count: students.length,
      teacher_count: teachers.length,
      guardian_count: guardians.length,
      admin_count: admins.length,
    };
  } catch (error) {
    console.error('Error fetching user counts:', error);
    return {
      users_count: 0,
      student_count: 0,
      teacher_count: 0,
      guardian_count: 0,
      admin_count: 0,
    };
  }
};
