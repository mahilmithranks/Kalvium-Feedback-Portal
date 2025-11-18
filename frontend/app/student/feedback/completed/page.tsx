"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function FeedbackCompleted() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-white">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="text-center"
      >
        <h1 className="text-3xl font-semibold text-[#FF2B51] mb-3">
          Feedback Submitted 🎉
        </h1>

        <p className="text-gray-600 mb-8">
          Thank you for your valuable feedback.  
          If there are more mentors assigned to you, return to your dashboard to continue.
        </p>

        <Link
          href="/student/dashboard"
          className="px-6 py-3 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
        >
          Go to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
