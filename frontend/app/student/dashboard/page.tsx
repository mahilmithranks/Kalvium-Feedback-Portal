"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function StudentDashboard() {
  const mentors = [
    { id: "mentorA", name: "Mentor A", status: "open" },
    { id: "mentorB", name: "Mentor B", status: "locked" },
    { id: "mentorC", name: "Mentor C", status: "locked" }
  ];

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Student Dashboard
      </motion.h1>

      <p className="text-gray-600 mb-6">
        Complete mentor feedback one by one. Unlock the next mentor after submission.
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {mentors.map((mentor, index) => (
          <motion.div
            key={mentor.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-6 rounded-xl shadow border ${
              mentor.status === "locked"
                ? "bg-gray-100 border-gray-300 opacity-60"
                : "bg-white border-[#FF2B51]"
            }`}
          >
            <h3 className="text-xl font-semibold mb-3 text-[#FF2B51]">
              {mentor.name}
            </h3>

            {mentor.status === "open" ? (
              <Link
                href={`/student/feedback/${mentor.id}`}
                className="block text-center px-4 py-2 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
              >
                Start Feedback
              </Link>
            ) : (
              <button className="block text-center px-4 py-2 bg-gray-400 text-white rounded-lg cursor-not-allowed">
                Locked
              </button>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
