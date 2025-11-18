"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });

  return (
    <div className="min-h-screen bg-iosblobs flex items-center justify-center px-4">
      <div className="card-soft w-full max-w-md">
        <h1 className="text-3xl font-semibold text-center mb-8">Admin Login</h1>

        <div className="flex flex-col gap-5">

          <input
            type="email"
            placeholder="Admin Email"
            className="input-modern"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            type="password"
            placeholder="Password"
            className="input-modern"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />

          <button className="btn-modern w-full">Login as Admin</button>

          <p className="text-center text-sm text-gray-700">
            Need an account?{" "}
            <Link href="/admin/auth/signup" className="text-blue-600 font-medium">
              Admin Signup
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
