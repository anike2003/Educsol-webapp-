import ClassDetailsInfo from "@/app/ui/dashboard/classes/class-details-info";

interface PageProps {
  params: {
    schoolId: string;
    classId: string;
  };
}

// Server Component
export default async function Page({ params }: PageProps) {
  const { schoolId, classId } = await params; // unwrap the Promise

  return <ClassDetailsInfo schoolId={schoolId} classId={classId} />;
}
