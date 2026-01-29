'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/app/contexts/AuthContext';
import { NAVIGATION } from '@/app/constants/navigation';
import { Role } from '@/app/constants/roles';

export default function NavLinks() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) return null;
  const role = user.role as Role;

  return (
    <nav className="space-y-1 px-2 py-4">
      {NAVIGATION
        .filter(link => link.roles.includes(role))
        .map(link => {
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.name}
              href={link.href}
              className={`block px-3 py-2 text-sm rounded-md transition
                ${
                  isActive
                    ? 'bg-green-100 text-green-700'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                }`}
            >
              {link.name}
            </Link>
          );
        })}
    </nav>
  );
}
