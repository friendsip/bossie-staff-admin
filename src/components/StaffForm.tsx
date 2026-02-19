"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { createStaff, updateStaff, type StaffMember } from "@/lib/api";

interface StaffFormProps {
  mode: "create" | "edit";
  initialData?: StaffMember;
}

export default function StaffForm({ mode, initialData }: StaffFormProps) {
  const router = useRouter();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [name, setName] = useState(initialData?.name ?? "");
  const [staffId, setStaffId] = useState(initialData?.id ?? "");
  const [email, setEmail] = useState(initialData?.email ?? "");
  const [phone, setPhone] = useState(initialData?.phone ?? "");
  const [role, setRole] = useState(initialData?.role ?? "");
  const [authority, setAuthority] = useState<string>(initialData?.authority_level ?? "staff");
  const [commPref, setCommPref] = useState(
    (initialData?.preferences?.communication_preference as string) ?? "email"
  );
  const [briefingStyle, setBriefingStyle] = useState(
    (initialData?.preferences?.briefing_style as string) ?? "concise"
  );

  // Auto-generate ID from name (only in create mode)
  useEffect(() => {
    if (mode === "create" && name) {
      setStaffId(name.toLowerCase().replace(/\s+/g, "_"));
    }
  }, [name, mode]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSaving(true);

    const preferences = {
      communication_preference: commPref,
      briefing_style: briefingStyle,
    };

    try {
      if (mode === "create") {
        await createStaff({
          id: staffId,
          name,
          email: email || undefined,
          phone: phone || undefined,
          role: role || undefined,
          authority_level: authority,
          preferences,
        });
      } else if (initialData) {
        await updateStaff(initialData.id, {
          name,
          email: email || undefined,
          phone: phone || undefined,
          role: role || undefined,
          authority_level: authority,
          preferences,
        });
      }
      router.push("/staff");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setSaving(false);
    }
  }

  const inputClass =
    "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent";
  const labelClass = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Name */}
      <div>
        <label className={labelClass}>
          Full Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
          placeholder="e.g. Sarah Johnson"
          className={inputClass}
        />
      </div>

      {/* Staff ID */}
      <div>
        <label className={labelClass}>Staff ID</label>
        <input
          type="text"
          value={staffId}
          onChange={(e) => setStaffId(e.target.value)}
          disabled={mode === "edit"}
          placeholder="Auto-generated from name"
          className={`${inputClass} ${mode === "edit" ? "bg-gray-50 text-gray-500" : ""}`}
        />
        <p className="text-xs text-gray-400 mt-1">
          {mode === "create"
            ? "Auto-generated from name. Edit only if needed."
            : "Cannot be changed after creation."}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Email */}
        <div>
          <label className={labelClass}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="sarah@example.com"
            className={inputClass}
          />
        </div>

        {/* Phone */}
        <div>
          <label className={labelClass}>Phone</label>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+447123456789"
            className={inputClass}
          />
        </div>
      </div>

      {/* Role */}
      <div>
        <label className={labelClass}>Role / Job Title</label>
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          placeholder="e.g. Senior Advisor, Operations Manager"
          className={inputClass}
        />
      </div>

      {/* Authority Level */}
      <div>
        <label className={labelClass}>Authority Level</label>
        <select
          value={authority}
          onChange={(e) => setAuthority(e.target.value)}
          className={inputClass}
        >
          <option value="staff">Staff</option>
          <option value="consultant">Consultant</option>
          <option value="admin">Admin</option>
        </select>
        <div className="mt-2 space-y-1">
          <p className="text-xs text-gray-400">
            <span className="font-medium text-red-700">Admin</span> — Receives approval requests and escalations
          </p>
          <p className="text-xs text-gray-400">
            <span className="font-medium text-blue-700">Consultant</span> — Can receive tasks, goals, and deals
          </p>
          <p className="text-xs text-gray-400">
            <span className="font-medium text-gray-600">Staff</span> — Task assignments and daily briefings
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Communication Preference */}
        <div>
          <label className={labelClass}>Communication Preference</label>
          <select
            value={commPref}
            onChange={(e) => setCommPref(e.target.value)}
            className={inputClass}
          >
            <option value="email">Email</option>
            <option value="whatsapp">WhatsApp</option>
          </select>
          <p className="text-xs text-gray-400 mt-1">
            How Bossie sends briefings and notifications.
          </p>
        </div>

        {/* Briefing Style */}
        <div>
          <label className={labelClass}>Briefing Style</label>
          <select
            value={briefingStyle}
            onChange={(e) => setBriefingStyle(e.target.value)}
            className={inputClass}
          >
            <option value="concise">Concise</option>
            <option value="detailed">Detailed</option>
          </select>
          <p className="text-xs text-gray-400 mt-1">
            How much detail in morning briefings.
          </p>
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
          <p className="text-sm text-red-700">{error}</p>
        </div>
      )}

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={saving || !name}
          className="px-5 py-2.5 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700 transition-colors disabled:opacity-50"
        >
          {saving ? "Saving..." : mode === "create" ? "Add Staff Member" : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/staff")}
          className="px-5 py-2.5 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
