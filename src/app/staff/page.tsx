export const dynamic = "force-dynamic";

import Link from "next/link";
import { getStaffList } from "@/lib/api";
import AuthorityBadge from "@/components/AuthorityBadge";
import StaffActions from "./StaffActions";

export default async function StaffListPage() {
  const staff = await getStaffList();

  const active = staff.filter((s) => s.active);
  const inactive = staff.filter((s) => !s.active);
  const adminCount = active.filter((s) => s.authority_level === "admin").length;

  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Staff Members</h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {active.length} active{inactive.length > 0 ? `, ${inactive.length} inactive` : ""}
          </p>
        </div>
        <Link
          href="/staff/new"
          className="px-4 py-2.5 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors"
        >
          Add Staff Member
        </Link>
      </div>

      {/* Active staff */}
      <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100">
        {active.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <svg className="w-12 h-12 text-gray-300 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            <p className="text-sm text-gray-500 mb-1">No staff members yet</p>
            <p className="text-xs text-gray-400">
              Add your first staff member to get started.
            </p>
          </div>
        ) : (
          active.map((member) => {
            const isLastAdmin = member.authority_level === "admin" && adminCount <= 1;
            const prefs = member.preferences || {};
            return (
              <div key={member.id} className="px-6 py-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2.5 mb-1">
                      <h3 className="text-sm font-semibold text-gray-900">{member.name}</h3>
                      <AuthorityBadge level={member.authority_level} />
                      {isLastAdmin && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-amber-50 text-amber-700 border border-amber-200">
                          Sole Admin
                        </span>
                      )}
                    </div>
                    {member.role && (
                      <p className="text-sm text-gray-500 mb-1.5">{member.role}</p>
                    )}
                    <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-gray-400">
                      {member.email && (
                        <span>{member.email}</span>
                      )}
                      {member.phone && (
                        <span>{member.phone}</span>
                      )}
                      {prefs.communication_preference && (
                        <span>
                          Prefers {prefs.communication_preference}
                        </span>
                      )}
                    </div>
                  </div>
                  <StaffActions
                    staffId={member.id}
                    staffName={member.name}
                    isLastAdmin={isLastAdmin}
                  />
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Inactive staff */}
      {inactive.length > 0 && (
        <div className="mt-8">
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
            Inactive
          </h2>
          <div className="bg-white rounded-xl border border-gray-200 divide-y divide-gray-100 opacity-60">
            {inactive.map((member) => (
              <div key={member.id} className="px-6 py-4">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2.5 mb-0.5">
                      <h3 className="text-sm font-medium text-gray-500">{member.name}</h3>
                      <AuthorityBadge level={member.authority_level} />
                      <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-500">
                        Inactive
                      </span>
                    </div>
                    {member.role && (
                      <p className="text-xs text-gray-400">{member.role}</p>
                    )}
                  </div>
                  <StaffActions
                    staffId={member.id}
                    staffName={member.name}
                    isInactive
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
