import QuickLink from "@/app/ui/dashboard/schools/quick-link";
import { SchoolHeader } from "@/app/ui/dashboard/schools/school-header";
import { StatCard } from "@/app/ui/dashboard/schools/stat-card";

interface SchoolOverviewProps {
  params: { schoolId: string };
}

export default async function SchoolOverviewPage({ params }: SchoolOverviewProps) {
  // Await params to satisfy Next.js App Router
  const { schoolId } = await Promise.resolve(params);

  // TODO: Replace with actual API call
  const school = {
    name: "Greenwood High",
    logoUrl: "/images/house-icon.png",
    totalStudents: 450,
    totalTeachers: 25,
    totalClasses: 15,
  };

  const quickLinks = [
    { label: "Classes", href: `/dashboard/schools/${schoolId}/classes` },
    { label: "Teachers", href: `/dashboard/schools/${schoolId}/teachers` },
    { label: "Subjects", href: `/dashboard/schools/${schoolId}/subjects` },
    { label: "Students", href: `/dashboard/schools/${schoolId}/students` },
    { label: "Sessions", href: `/dashboard/schools/${schoolId}/sessions` },
    { label: "Settings", href: `/dashboard/schools/${schoolId}/settings` },
  ];

  return (
    <div className="p-6 space-y-8">
      <SchoolHeader name={school.name} logoUrl={school.logoUrl} />

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Students" value={school.totalStudents} />
        <StatCard title="Teachers" value={school.totalTeachers} />
        <StatCard title="Classes" value={school.totalClasses} />
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 mt-8">
        {quickLinks.map((link) => (
          <QuickLink key={link.href} label={link.label} href={link.href} />
        ))}
      </div>
    </div>
  );
}
