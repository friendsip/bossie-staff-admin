export const dynamic = "force-dynamic";

import Link from "next/link";
import { getStaffMember } from "@/lib/api";
import StaffForm from "@/components/StaffForm";

export default async function EditStaffPage({ params }: { params: { id: string } }) {
  let staff;
  try {
    staff = await getStaffMember(params.id);
  } catch {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-gray-500 mb-2">Staff member not found.</p>
        <Link href="/staff" className="text-sm text-brand-600 hover:text-brand-700">
          &larr; Back to Staff
        </Link>
      </div>
    );
  }

  return (
    <>
      <div className="mb-6">
        <Link href="/staff" className="text-sm text-brand-600 hover:text-brand-700 transition-colors">
          &larr; Back to Staff
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mt-2">Edit {staff.name}</h1>
        <p className="text-sm text-gray-500 mt-0.5">
          Update details and authority level for this team member.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 px-6 py-6">
        <StaffForm mode="edit" initialData={staff} />
      </div>
    </>
  );
}
