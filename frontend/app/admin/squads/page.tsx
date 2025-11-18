"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function SquadManager() {
  const [squad, setSquad] = useState("");
  const [squads, setSquads] = useState([
    { id: 1, name: "81", students: 42 },
    { id: 2, name: "82", students: 37 },
    { id: 3, name: "91", students: 35 },
  ]);

  const addSquad = () => {
    if (squad.trim() === "") return;
    setSquads([
      ...squads,
      {
        id: Date.now(),
        name: squad,
        students: Math.floor(Math.random() * 50) + 20,
      },
    ]);
    setSquad("");
  };

  const removeSquad = (id: number) => {
    setSquads(squads.filter((s) => s.id !== id));
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Squad Manager
      </motion.h1>

      <div className="max-w-3xl bg-white border p-6 rounded-xl shadow space-y-6">

        <h2 className="text-xl font-semibold text-[#FF2B51]">Add Squad</h2>

        <div className="flex gap-3">
          <input
            type="text"
            placeholder="Enter Squad (e.g., 81)"
            className="border p-3 rounded w-full"
            value={squad}
            onChange={(e) => setSquad(e.target.value)}
          />
          <button
            onClick={addSquad}
            className="px-6 bg-[#FF2B51] text-white rounded-lg hover:bg-[#e02648] transition"
          >
            Add
          </button>
        </div>

        <hr className="my-6" />

        <h2 className="text-xl font-semibold text-[#FF2B51] mb-4">
          Squad List
        </h2>

        <div className="space-y-4">
          {squads.map((s, idx) => (
            <div
              key={s.id}
              className="p-4 border rounded-xl flex justify-between items-center bg-gray-50"
            >
              <div>
                <p className="font-medium text-lg">
                  {idx + 1}. Squad {s.name}
                </p>
                <p className="text-sm text-gray-600">
                  Students: {s.students}
                </p>
              </div>

              <button
                onClick={() => removeSquad(s.id)}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}
