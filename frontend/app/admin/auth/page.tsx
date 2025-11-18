"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AdminAuthPortal() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-3xl font-semibold text-[#FF2B51] mb-4">
          Kalvium Admin Portal
        </h1>

        <p className="text-gray-600 max-w-md mb-10">
          Restricted access. Only authorized administrators can log in or create accounts.
        </p>

        <div className="flex flex-col gap-4 w-full max-w-sm">
          <Link
            href="/admin/auth/login"
            className="w-full px-6 py-3 bg-[#FF2B51] text-white rounded-lg text-center hover:bg-[#e02648] transition"
          >
            Admin Login
          </Link>

          <Link
            href="/admin/auth/signup"
            className="w-full px-6 py-3 border border-[#FF2B51] text-[#FF2B51] rounded-lg text-center hover:bg-[#fff0f4] transition"
          >
            Admin Signup
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
