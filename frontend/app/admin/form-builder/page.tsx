"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function FormBuilder() {
  const [questions, setQuestions] = useState([
    { id: 1, text: "Rate your mentor (1-5)", type: "rating" },
    { id: 2, text: "What went well this week?", type: "text" },
    { id: 3, text: "What were your challenges?", type: "text" },
    { id: 4, text: "Any suggestions?", type: "text" },
  ]);

  const [newQuestion, setNewQuestion] = useState({
    text: "",
    type: "text",
  });

  const addQuestion = () => {
    if (newQuestion.text.trim() === "") return;
    setQuestions([
      ...questions,
      { id: Date.now(), text: newQuestion.text, type: newQuestion.type },
    ]);
    setNewQuestion({ text: "", type: "text" });
  };

  const removeQuestion = (id: number) => {
    setQuestions(questions.filter((q) => q.id !== id));
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-white">
      <motion.h1
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-3xl font-semibold text-[#FF2B51] mb-6"
      >
        Form Builder
      </motion.h1>

      <div className="max-w-3xl bg-white border p-6 rounded-xl shadow space-y-6">
        
        <h2 className="text-xl font-semibold text-[#FF2B51] mb-4">Current Questions</h2>

        <div className="space-y-4">
          {questions.map((q, idx) => (
            <div
              key={q.id}
              className="p-4 border rounded-xl flex justify-between items-center bg-gray-50"
            >
              <div>
                <p className="font-medium">{idx + 1}. {q.text}</p>
                <p className="text-sm text-gray-500">Type: {q.type}</p>
              </div>
              <button
                onClick={() => removeQuestion(q.id)}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <hr className="my-6" />

        <h2 className="text-xl font-semibold text-[#FF2B51]">Add New Question</h2>

        <input
          type="text"
          placeholder="Enter question"
          className="border p-3 rounded w-full mt-3"
          value={newQuestion.text}
          onChange={(e) =>
            setNewQuestion({ ...newQuestion, text: e.target.value })
          }
        />

        <select
          className="border p-3 rounded w-full mt-3"
          value={newQuestion.type}
          onChange={(e) =>
            setNewQuestion({ ...newQuestion, type: e.target.value })
          }
        >
          <option value="text">Text</option>
          <option value="rating">Rating</option>
          <option value="boolean">Yes / No</option>
        </select>

        <button
          onClick={addQuestion}
          className="w-full mt-4 bg-[#FF2B51] text-white p-3 rounded-lg hover:bg-[#e02648] transition"
        >
          Add Question
        </button>
      </div>
    </div>
  );
}
