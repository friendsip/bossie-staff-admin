"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { deactivateStaff, updateStaff } from "@/lib/api";
import ConfirmDialog from "@/components/ConfirmDialog";

interface StaffActionsProps {
  staffId: string;
  staffName: string;
  isLastAdmin?: boolean;
  isInactive?: boolean;
}

export default function StaffActions({
  staffId,
  staffName,
  isLastAdmin = false,
  isInactive = false,
}: StaffActionsProps) {
  const router = useRouter();
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  async function handleDeactivate() {
    setLoading(true);
    try {
      await deactivateStaff(staffId);
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to deactivate");
    } finally {
      setLoading(false);
      setShowConfirm(false);
    }
  }

  async function handleReactivate() {
    setLoading(true);
    try {
      await updateStaff(staffId, { active: true });
      router.refresh();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Failed to reactivate");
    } finally {
      setLoading(false);
    }
  }

  if (isInactive) {
    return (
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href={`/staff/${staffId}`}
          className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Edit
        </Link>
        <button
          onClick={handleReactivate}
          disabled={loading}
          className="px-3 py-1.5 text-xs font-medium text-green-700 bg-green-50 rounded-lg hover:bg-green-100 transition-colors disabled:opacity-50"
        >
          {loading ? "..." : "Reactivate"}
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href={`/staff/${staffId}`}
          className="px-3 py-1.5 text-xs font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Edit
        </Link>
        <button
          onClick={() => setShowConfirm(true)}
          disabled={isLastAdmin}
          title={isLastAdmin ? "Cannot deactivate the sole admin" : "Deactivate staff member"}
          className="px-3 py-1.5 text-xs font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Deactivate
        </button>
      </div>
      <ConfirmDialog
        open={showConfirm}
        title="Deactivate Staff Member"
        message={`Are you sure you want to deactivate ${staffName}? They will no longer receive briefings, tasks, or notifications from Bossie. This can be reversed.`}
        confirmLabel="Deactivate"
        onConfirm={handleDeactivate}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  );
}
