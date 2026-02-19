"use client";

import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter();

  async function handleSignOut() {
    document.cookie = "bossie-staff-admin-auth=; path=/; max-age=0";
    router.push("/login");
    router.refresh();
  }

  return (
    <header className="bg-brand-900 text-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div>
          <h1 className="text-lg font-bold tracking-tight">Bossie</h1>
          <p className="text-xs text-white/50">Staff Admin</p>
        </div>
        <button
          onClick={handleSignOut}
          className="text-sm text-white/60 hover:text-white transition-colors"
        >
          Sign out
        </button>
      </div>
    </header>
  );
}
