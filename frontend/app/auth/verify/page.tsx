"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function Verify() {
  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md bg-white p-8 rounded-xl shadow text-center"
      >
        <h2 className="text-2xl font-semibold text-[#FF2B51] mb-4">
          Verify your Email
        </h2>

        <p className="text-gray-600 mb-6">
          A verification link has been sent to your <span className="font-medium">@kalvium.community</span> email.  
          Please click the link to activate your account.
        </p>

        <Link
          href="/auth/login"
          className="px-6 py-3 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
        >
          Back to Login
        </Link>
      </motion.div>
    </div>
  );
}
