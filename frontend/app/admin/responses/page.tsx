"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function ResponsesPage() {
  const [selectedSquad, setSelectedSquad] = useState("");
  const [selectedMentor, setSelectedMentor] = useState("");

  const squads = ["81", "82", "91", "92"];
  const mentors = ["Mentor A", "Mentor B", "Mentor C"];

  const responses = [
    {
      id: 1,
      student: "John Doe",
      squad: "81",
      mentor: "Mentor A",
      rating: 4,
      good: "The session was clear.",
      challenges: "Nothing major.",
      suggestions: "More examples would help.",
      anonymous: false,
    },
    {
      id: 2,
      student: "Priya",
      squad: "82",
      mentor: "Mentor B",
      rating: 5,
      good: "Amazing guidance.",
      challenges: "None.",
      suggestions: "Keep it up!",
      anonymous: true,
    },
  ];

  const filteredResponses = responses.filter((res) => {
    return (
      (selectedSquad === "" || res.squad === selectedSquad) &&
      (selectedMentor === "" || res.mentor === selectedMentor)
    );
  });

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Responses
      </motion.h1>

      <div className="flex gap-4 mb-8 flex-wrap">
        <select
          className="border p-3 rounded"
          value={selectedSquad}
          onChange={(e) => setSelectedSquad(e.target.value)}
        >
          <option value="">Filter by Squad</option>
          {squads.map((sq) => (
            <option key={sq} value={sq}>
              Squad {sq}
            </option>
          ))}
        </select>

        <select
          className="border p-3 rounded"
          value={selectedMentor}
          onChange={(e) => setSelectedMentor(e.target.value)}
        >
          <option value="">Filter by Mentor</option>
          {mentors.map((m) => (
            <option key={m} value={m}>
              {m}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-6">
        {filteredResponses.map((res, idx) => (
          <motion.div
            key={res.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-6 border bg-gray-50 rounded-xl shadow"
          >
            <div className="flex justify-between mb-3">
              <h2 className="text-xl font-semibold text-[#FF2B51]">
                {res.mentor}
              </h2>

              <span className="px-3 py-1 bg-[#FF2B51] text-white rounded-full">
                Squad {res.squad}
              </span>
            </div>

            <p className="text-gray-700 mb-2">
              <span className="font-medium">Rating:</span> {res.rating}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-medium">What went well:</span> {res.good}
            </p>

            <p className="text-gray-700 mb-1">
              <span className="font-medium">Challenges:</span> {res.challenges}
            </p>

            <p className="text-gray-700 mb-3">
              <span className="font-medium">Suggestions:</span>{" "}
              {res.suggestions}
            </p>

            <p className="text-sm text-gray-500 mt-2">
              {res.anonymous ? "Anonymous feedback" : `By: ${res.student}`}
            </p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
