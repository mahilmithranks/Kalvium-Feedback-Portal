"use client";

import { useState } from "react";
import Link from "next/link";

export default function StudentSignup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    squad: "",
  });

  return (
    <div className="min-h-screen bg-iosblobs flex items-center justify-center px-4">
      <div className="card-soft w-full max-w-md">
        <h1 className="text-3xl font-semibold text-center mb-8">Student Signup</h1>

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

          <select
            className="input-modern"
            value={form.squad}
            onChange={(e) => setForm({ ...form, squad: e.target.value })}
          >
            <option value="">Select Squad</option>
            <option value="81">Squad 81</option>
            <option value="82">Squad 82</option>
            <option value="91">Squad 91</option>
            <option value="92">Squad 92</option>
          </select>

          <button className="btn-modern w-full">Signup</button>

          <p className="text-center text-sm text-gray-700">
            Already have an account?{" "}
            <Link href="/auth/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}
