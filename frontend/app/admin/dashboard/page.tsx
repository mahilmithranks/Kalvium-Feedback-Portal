"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AdminDashboard() {
  const stats = [
    { title: "Total Squads", value: 12, link: "/admin/squads" },
    { title: "Total Mentors", value: 25, link: "/admin/mentors" },
    { title: "Active Form", value: "Week 8", link: "/admin/form-builder" },
    { title: "Pending Students", value: 88, link: "/admin/analytics" },
  ];

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Admin Dashboard
      </motion.h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="p-6 rounded-xl shadow border border-[#FF2B51] bg-white"
          >
            <h2 className="text-xl font-semibold text-[#FF2B51]">{item.title}</h2>
            <p className="text-3xl font-bold mt-2">{item.value}</p>

            <Link
              href={item.link}
              className="inline-block mt-4 px-4 py-2 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
            >
              View
            </Link>
          </motion.div>
        ))}
      </div>

      <div className="mt-10 grid md:grid-cols-3 gap-6">
        <Link
          href="/admin/form-builder"
          className="p-6 rounded-xl shadow bg-white border hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold text-[#FF2B51] mb-2">Form Builder</h3>
          <p className="text-gray-600">Create or edit weekly feedback forms.</p>
        </Link>

        <Link
          href="/admin/mentors"
          className="p-6 rounded-xl shadow bg-white border hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold text-[#FF2B51] mb-2">Mentor Manager</h3>
          <p className="text-gray-600">Add, remove and assign mentors to squads.</p>
        </Link>

        <Link
          href="/admin/analytics"
          className="p-6 rounded-xl shadow bg-white border hover:shadow-lg transition"
        >
          <h3 className="text-xl font-semibold text-[#FF2B51] mb-2">Analytics</h3>
          <p className="text-gray-600">Track squad-wise form completion.</p>
        </Link>
      </div>
    </div>
  );
}
