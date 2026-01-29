import EditClassUI from "@/app/ui/dashboard/classes/edit-class";
import classesData from "@/app/constants/classes";

interface PageProps {
  params: {
    schoolId: string;
    classId: string;
  };
}

export default function Page({ params }: PageProps) {
  const { schoolId, classId } = params;

  // Find the class being edited
  const classData = classesData.find(
    (c) => c.schoolId === schoolId && c.id === classId
  );

  if (!classData) {
    return (
      <div className="p-6 text-center text-red-600 font-medium">
        Class not found
      </div>
    );
  }

  return (
    <EditClassUI
      schoolId={schoolId}
      classData={classData}
    />
  );
}
