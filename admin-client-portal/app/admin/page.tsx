"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminPage() {
  const router = useRouter();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn");

    if (!isLoggedIn) {
      router.push("/");
    }
  }, [router]);

  const logout = () => {
    localStorage.removeItem("adminLoggedIn");
    router.push("/");
  };

  return (
    <div className="min-h-screen p-8">
      <div className="mb-8 flex justify-between">
        <h1 className="text-3xl font-bold">
          Admin Dashboard
        </h1>

        <button
          onClick={logout}
          className="rounded bg-red-500 px-4 py-2 text-white"
        >
          Logout
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
      <Link href="/admin/vendors">
        <button className="rounded bg-blue-500 p-6 text-white">
          Vendor Management
        </button>
      </Link>

        <button className="rounded bg-blue-500 p-6 text-white">
          venue Master
        </button>

        <button className="rounded bg-blue-500 p-6 text-white">
          Birthday Events
        </button>

        <button className="rounded bg-blue-500 p-6 text-white">
          Wedding Events
        </button>

        <button className="rounded bg-blue-500 p-6 text-white">
          Corporate Events
        </button>
      </div>
    </div>
  );
}