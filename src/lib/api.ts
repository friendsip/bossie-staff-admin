const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";
const ADMIN_KEY = process.env.NEXT_PUBLIC_ADMIN_API_KEY || "";

async function fetchAdminAPI<T>(path: string, options?: RequestInit): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      "X-Admin-Key": ADMIN_KEY,
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`API error ${res.status}: ${body}`);
  }

  return res.json();
}

export interface StaffMember {
  id: string;
  name: string;
  phone: string | null;
  email: string | null;
  role: string | null;
  authority_level: "admin" | "consultant" | "staff";
  active: boolean;
  preferences: Record<string, string>;
  created_at: string;
}

export interface StaffCreatePayload {
  id?: string;
  name: string;
  phone?: string;
  email?: string;
  role?: string;
  authority_level: string;
  preferences?: Record<string, string>;
}

export interface StaffUpdatePayload {
  name?: string;
  phone?: string;
  email?: string;
  role?: string;
  authority_level?: string;
  active?: boolean;
  preferences?: Record<string, string>;
}

export function getStaffList(): Promise<StaffMember[]> {
  return fetchAdminAPI<StaffMember[]>("/api/admin/staff");
}

export function getStaffMember(id: string): Promise<StaffMember> {
  return fetchAdminAPI<StaffMember>(`/api/admin/staff/${id}`);
}

export function createStaff(data: StaffCreatePayload): Promise<StaffMember> {
  return fetchAdminAPI<StaffMember>("/api/admin/staff", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateStaff(id: string, data: StaffUpdatePayload): Promise<StaffMember> {
  return fetchAdminAPI<StaffMember>(`/api/admin/staff/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
}

export function deactivateStaff(id: string): Promise<{ id: string; name: string; active: boolean }> {
  return fetchAdminAPI<{ id: string; name: string; active: boolean }>(`/api/admin/staff/${id}`, {
    method: "DELETE",
  });
}
