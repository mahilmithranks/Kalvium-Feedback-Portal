"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useParams, useRouter } from "next/navigation";

export default function MentorFeedback() {
  const params = useParams();
  const router = useRouter();
  const mentorId = params.mentorId;

  const [form, setForm] = useState({
    rating: "",
    good: "",
    challenges: "",
    suggestions: "",
    anonymous: false,
  });

  const handleSubmit = () => {
    router.push("/student/feedback/completed");
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Feedback for {mentorId}
      </motion.h1>

      <div className="max-w-2xl bg-white border p-6 rounded-xl shadow space-y-6">
        
        <div>
          <label className="font-medium text-gray-700">Rating (1-5)</label>
          <input
            type="number"
            min="1"
            max="5"
            className="border p-3 rounded w-full mt-2"
            value={form.rating}
            onChange={(e) => setForm({ ...form, rating: e.target.value })}
          />
        </div>

        <div>
          <label className="font-medium text-gray-700">What went well?</label>
          <textarea
            className="border p-3 rounded w-full mt-2"
            rows={3}
            value={form.good}
            onChange={(e) => setForm({ ...form, good: e.target.value })}
          />
        </div>

        <div>
          <label className="font-medium text-gray-700">What were your challenges?</label>
          <textarea
            className="border p-3 rounded w-full mt-2"
            rows={3}
            value={form.challenges}
            onChange={(e) => setForm({ ...form, challenges: e.target.value })}
          />
        </div>

        <div>
          <label className="font-medium text-gray-700">Suggestions</label>
          <textarea
            className="border p-3 rounded w-full mt-2"
            rows={3}
            value={form.suggestions}
            onChange={(e) => setForm({ ...form, suggestions: e.target.value })}
          />
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={form.anonymous}
            onChange={(e) => setForm({ ...form, anonymous: e.target.checked })}
          />
          <label className="text-gray-700">Submit anonymously</label>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-[#FF2B51] text-white p-3 rounded-lg hover:bg-[#e02648] transition"
        >
          Submit Feedback
        </button>
      </div>
    </div>
  );
}
