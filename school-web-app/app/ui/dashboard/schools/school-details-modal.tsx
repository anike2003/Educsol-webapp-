"use client";

import { useState, useEffect } from "react";
import { partialUpdateSchool, deleteSchool, SchoolType } from "@/app/src/api/services/schoolService";

interface SchoolDetailsModalProps {
  school: SchoolType | null;
  isOpen: boolean;
  onClose: () => void;
  onSchoolUpdated: () => void;
  onSchoolDeleted: () => void;
}

export default function SchoolDetailsModal({
  school,
  isOpen,
  onClose,
  onSchoolUpdated,
  onSchoolDeleted,
}: SchoolDetailsModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // UI-only form (you can include extra fields for display)
  const [editForm, setEditForm] = useState({
    name: "",
    code: "",
  });

  useEffect(() => {
    if (school) {
      setEditForm({
        name: school.name || "",
        code: school.code || "",
      });
    }
  }, [school, isEditing]);

  const handleChange = (field: keyof typeof editForm, value: string) => {
    setEditForm(prev => ({ ...prev, [field]: value }));
  };

  const handleUpdateSchool = async () => {
    if (!school?.id) return;

    setLoading(true);
    setError(null);

    try {
      await partialUpdateSchool(school.id, {
        name: editForm.name.trim(),
        code: editForm.code.trim(),
      });
      setIsEditing(false);
      onSchoolUpdated();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to update school");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSchool = async () => {
    if (!school?.id) return;

    setLoading(true);
    setError(null);

    try {
      await deleteSchool(school.id);
      onSchoolDeleted();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Failed to delete school");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || !school) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-white rounded-lg shadow-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto"
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b">
          <h2 className="text-xl font-bold">{isEditing ? "Edit School" : "School Details"}</h2>
          <button onClick={onClose} className="text-2xl font-bold text-gray-500">×</button>
        </div>

        {/* Body */}
        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
              {error}
            </div>
          )}

          {!isEditing ? (
            /* VIEW MODE */
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
                  <span className="text-green-600 text-2xl font-bold">{school.name.charAt(0)}</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold">{school.name}</h3>
                  <p className="text-gray-600">{school.code}</p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6 mt-4">
                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Name</label>
                    <p>{school.name}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Code</label>
                    <p>{school.code}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Status</label>
                    <p>{school.status}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="text-sm font-medium">Created</label>
                    <p>{new Date(school.created_at).toLocaleDateString()}</p>
                  </div>
                  <div>
                    <label className="text-sm font-medium">Last Updated</label>
                    <p>{new Date(school.updated_at).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-4 border-t pt-4">
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-2 border border-green-600 text-green-600 rounded-md hover:bg-green-50"
                >
                  Edit School
                </button>
                <button
                  onClick={() => setShowDeleteConfirm(true)}
                  className="px-4 py-2 border border-red-600 text-red-600 rounded-md hover:bg-red-50"
                >
                  Delete School
                </button>
              </div>
            </div>
          ) : (
            /* EDIT MODE */
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <input
                  className="input"
                  placeholder="School Name"
                  value={editForm.name}
                  onChange={(e) => handleChange("name", e.target.value)}
                />
                <input
                  className="input"
                  placeholder="School Code"
                  value={editForm.code}
                  onChange={(e) => handleChange("code", e.target.value)}
                />
              </div>

              <div className="flex justify-end gap-3 mt-4 border-t pt-4">
                <button onClick={() => setIsEditing(false)} className="px-4 py-2 border rounded-md">
                  Cancel
                </button>
                <button
                  onClick={handleUpdateSchool}
                  disabled={loading || !editForm.name.trim() || !editForm.code.trim()}
                  className="px-6 py-2 bg-green-600 text-white rounded-md disabled:opacity-50"
                >
                  {loading ? "Updating..." : "Update School"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* DELETE CONFIRM */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-60 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h3 className="text-lg font-semibold mb-4">Delete School</h3>
            <p className="mb-4 text-sm text-gray-600">
              Are you sure you want to delete <strong>{school.name}</strong>? This action cannot be undone.
            </p>

            <div className="flex justify-end gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="px-4 py-2 border rounded-md">
                Cancel
              </button>
              <button
                onClick={handleDeleteSchool}
                disabled={loading}
                className="px-4 py-2 bg-red-600 text-white rounded-md disabled:opacity-50"
              >
                {loading ? "Deleting..." : "Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
