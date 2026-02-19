import Link from "next/link";
import StaffForm from "@/components/StaffForm";

export default function NewStaffPage() {
  return (
    <>
      <div className="mb-6">
        <Link href="/staff" className="text-sm text-brand-600 hover:text-brand-700 transition-colors">
          &larr; Back to Staff
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Add Staff Member</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Set up a new team member for Bossie to manage.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 px-6 py-6">
        <StaffForm mode="create" />
      </div>
    </>
  );
}
