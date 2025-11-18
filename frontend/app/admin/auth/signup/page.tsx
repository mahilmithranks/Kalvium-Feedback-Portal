"use client";

import { useState } from "react";
import Link from "next/link";

export default function AdminSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  return (
    <div className="min-h-screen bg-iosblobs flex items-center justify-center px-4">
      {/* CARD */}
      <div className="card-soft w-full max-w-md">
        
        <h1 className="text-3xl font-semibold text-center mb-8">
          Admin Signup
        </h1>

        <div className="flex flex-col gap-5">

          <input
            type="text"
            placeholder="Full Name"
            className="input-modern"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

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

          <button className="btn-modern w-full">
            Create Admin Account
          </button>

          <p className="text-center text-sm text-gray-700 mt-2">
            Already admin?{" "}
            <Link href="/admin/auth/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
