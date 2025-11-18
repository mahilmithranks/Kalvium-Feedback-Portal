"use client";

import { motion } from "framer-motion";

export default function AnalyticsPage() {
  const squads = [
    { name: "81", total: 42, submitted: 37 },
    { name: "82", total: 38, submitted: 29 },
    { name: "91", total: 35, submitted: 24 },
    { name: "92", total: 33, submitted: 33 },
  ];

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Analytics Overview
      </motion.h1>

      <p className="text-gray-600 mb-6">
        Track squad-wise feedback completion for the current active form.
      </p>

      <div className="space-y-6">
        {squads.map((sq, idx) => {
          const completion = Math.round((sq.submitted / sq.total) * 100);

          return (
            <motion.div
              key={sq.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-6 border bg-gray-50 rounded-xl shadow"
            >
              <div className="flex justify-between items-center mb-3">
                <h2 className="text-xl font-semibold">
                  Squad {sq.name}
                </h2>

                <span
                  className={`px-3 py-1 rounded-full text-white text-sm ${
                    completion === 100
                      ? "bg-green-600"
                      : completion >= 75
                      ? "bg-yellow-500"
                      : "bg-red-500"
                  }`}
                >
                  {completion}% Completed
                </span>
              </div>

              <div className="w-full bg-gray-300 rounded-full h-3 overflow-hidden">
                <div
                  className="h-full bg-[#FF2B51]"
                  style={{ width: `${completion}%` }}
                ></div>
              </div>

              <p className="text-sm text-gray-700 mt-3">
                {sq.submitted} submitted • {sq.total - sq.submitted} pending
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
