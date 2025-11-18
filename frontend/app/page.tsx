"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-[#FF2B51] mb-4"
      >
        Kalvium Feedback Portal
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-lg text-gray-600 max-w-xl text-center mb-10"
      >
        A structured platform for students to submit feedback and for admins to manage forms, squads, mentors, and analytics.
      </motion.p>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="flex flex-col md:flex-row gap-4"
      >
        <Link
          href="/auth/login"
          className="px-6 py-3 rounded-lg bg-[#FF2B51] text-white text-lg font-medium hover:bg-[#e02648] transition text-center"
        >
          Student Login
        </Link>

        <Link
          href="/admin/auth/login"
          className="px-6 py-3 rounded-lg border border-[#FF2B51] text-[#FF2B51] text-lg font-medium hover:bg-[#ffecf1] transition text-center"
        >
          Admin Login
        </Link>
      </motion.div>
    </div>
  );
}
