import ClassesList from "@/app/ui/dashboard/classes/class-list";

interface PageProps {
  params: { schoolId: string };
}

// Server component
export default async function ClassesPage({ params }: PageProps) {
  const { schoolId } = await params;
  return <ClassesList schoolId={schoolId} />;
}
