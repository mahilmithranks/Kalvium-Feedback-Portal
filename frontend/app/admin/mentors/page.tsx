"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function MentorManager() {
  const [mentorName, setMentorName] = useState("");
  const [selectedSquad, setSelectedSquad] = useState("");
  const [mentors, setMentors] = useState([
    { id: 1, name: "Mentor A", squads: ["81"] },
    { id: 2, name: "Mentor B", squads: ["81", "82"] },
  ]);

  const squads = ["71", "72", "81", "82", "91", "92"];

  const addMentor = () => {
    if (mentorName.trim() === "") return;
    setMentors([
      ...mentors,
      { id: Date.now(), name: mentorName, squads: [] },
    ]);
    setMentorName("");
  };

  const assignSquad = (id: number) => {
    if (selectedSquad === "") return;
    setMentors(
      mentors.map((m) =>
        m.id === id && !m.squads.includes(selectedSquad)
          ? { ...m, squads: [...m.squads, selectedSquad] }
          : m
      )
    );
    setSelectedSquad("");
  };

  const removeMentor = (id: number) => {
    setMentors(mentors.filter((m) => m.id !== id));
  };

  const removeSquad = (mentorId: number, squad: string) => {
    setMentors(
      mentors.map((m) =>
        m.id === mentorId
          ? { ...m, squads: m.squads.filter((s) => s !== squad) }
          : m
      )
    );
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Mentor Manager
      </motion.h1>

      <div className="max-w-3xl bg-white border p-6 rounded-xl shadow space-y-6">

        <h2 className="text-xl font-semibold text-[#FF2B51]">Add Mentor</h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Mentor Name"
            className="border p-3 rounded w-full"
            value={mentorName}
            onChange={(e) => setMentorName(e.target.value)}
          />
          <button
            onClick={addMentor}
            className="px-6 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
          >
            Add
          </button>
        </div>

        <hr className="my-6" />

        <h2 className="text-xl font-semibold text-[#FF2B51] mb-4">
          Mentor List
        </h2>

        <div className="space-y-4">
          {mentors.map((mentor, idx) => (
            <div
              key={mentor.id}
              className="p-4 border rounded-xl bg-gray-50 shadow-sm"
            >
              <div className="flex justify-between items-center">
                <p className="font-medium text-lg">
                  {idx + 1}. {mentor.name}
                </p>

                <button
                  onClick={() => removeMentor(mentor.id)}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                >
                  Remove
                </button>
              </div>

              <div className="mt-4">
                <p className="font-medium mb-2">Assigned Squads:</p>

                <div className="flex gap-2 flex-wrap mb-3">
                  {mentor.squads.map((sq) => (
                    <span
                      key={sq}
                      className="px-3 py-1 bg-[#FF2B51] text-white rounded-full flex items-center gap-2"
                    >
                      {sq}
                      <button onClick={() => removeSquad(mentor.id, sq)}>✕</button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-3">
                  <select
                    className="border p-2 rounded"
                    value={selectedSquad}
                    onChange={(e) => setSelectedSquad(e.target.value)}
                  >
                    <option value="">Assign Squad</option>
                    {squads.map((sq) => (
                      <option key={sq} value={sq}>
                        {sq}
                      </option>
                    ))}
                  </select>

                  <button
                    onClick={() => assignSquad(mentor.id)}
                    className="px-4 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
                  >
                    Assign
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
