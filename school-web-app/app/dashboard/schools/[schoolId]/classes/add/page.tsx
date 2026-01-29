import AddClassUI from "@/app/ui/dashboard/classes/add-class";

interface PageProps {
  params: { schoolId: string };
}

export default function Page({ params }: PageProps) {
  return <AddClassUI schoolId={params.schoolId} />;
}
