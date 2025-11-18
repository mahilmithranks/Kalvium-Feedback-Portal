"use client";

import { useState } from "react";
import Link from "next/link";

export default function StudentLogin() {
  const [form, setForm] = useState({ email: "", password: "" });

  return (
    <div className="min-h-screen bg-iosblobs flex items-center justify-center px-4">
      <div className="card-soft w-full max-w-md">
        <h1 className="text-3xl font-semibold text-center mb-8">Student Login</h1>

        <div className="flex flex-col gap-5">
          <input
            type="email"
            placeholder="Kalvium Student Email"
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

          <button className="btn-modern w-full">Login</button>

          <p className="text-center text-sm text-gray-700">
            Don’t have an account?{" "}
            <Link href="/auth/signup" className="text-blue-600 font-medium">
              Signup
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
