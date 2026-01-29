"use client";
import { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { fetchDashboardMetrics, DashboardMetrics } from '../../src/api/services/schoolService';

export default function MetricCardWrapper() {
  const [metrics, setMetrics] = useState<DashboardMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  // Helper function to get school ID based on user role
  const getUserSchoolId = (): string | undefined => {
    if (!user) return undefined;

    // Super Admin sees all schools - no filter
    if (user.role === 'SUPER_ADMIN') {
      return undefined;
    }

    // Admin and Teacher see only their school
    return user.school_id;
  };

  useEffect(() => {
    const loadMetrics = async () => {
      try {
        setLoading(true);
        setError(null);

        // Get school_id based on user role
        const schoolId = getUserSchoolId();

        const data = await fetchDashboardMetrics(schoolId);
        setMetrics(data);
      } catch (err) {
        setError('Failed to load dashboard metrics');
        console.error('Metrics loading error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadMetrics();
    }
  }, [user]);

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="p-4 rounded-lg animate-pulse">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gray-300 rounded-full"></div>
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-300 rounded w-1/2"></div>
                <div className="h-6 bg-gray-300 rounded w-3/4"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-red-600">⚠️</span>
            <p className="text-red-800 text-sm font-medium">{error}</p>
          </div>
          <button
            onClick={() => window.location.reload()}
            className="text-red-600 text-sm underline hover:text-red-800"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetricCard
        title="Students"
        value={metrics?.students.toString() || '0'}
        avatarSrc="/images/student.png"
        color="text-yellow-500"
      />
      <MetricCard
        title="Teachers"
        value={metrics?.teachers.toString() || '0'}
        avatarSrc="/images/teacher.png"
        color="text-teal-600"
      />
      <MetricCard
        title="Guardians"
        value={metrics?.guardians.toString() || '0'}
        avatarSrc="/images/parents.png"
        color="text-purple-600"
      />
      <MetricCard
        title="Users"
        value={metrics?.users.toString() || '0'}
        avatarSrc="/images/users.png"
        color="text-green-600"
      />
    </>
  );
}

// MetricCard component
export function MetricCard({
  title,
  value,
  avatarSrc,
  color,
}: {
  title: string;
  value: string;
  avatarSrc: string;
  color: string;
}) {
  return (
    <div className={`p-4 rounded-lg flex items-center space-x-4`}>
      <img
        src={avatarSrc}
        alt={`${title} Avatar`}
        className="w-12 h-12 rounded-full"
      />
      <div>
        <p className="text-sm text-neutral-600 font-semibold uppercase">
          {title}
        </p>
        <p className={`${color} text-2xl font-semibold`}>{value}</p>
      </div>
    </div>
  );
}