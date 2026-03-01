"use client";

import { useState } from "react";

interface FormData {
  name: string;
  email: string;
  task: string;
}

export default function Home() {
  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    task: "",
  });

  const [message, setMessage] = useState("");
  const [history, setHistory] = useState<FormData[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await fetch("YOUR_N8N_WEBHOOK_URL", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      setMessage("Automation Triggered Successfully ✅");

      setHistory([...history, form]);

      setForm({ name: "", email: "", task: "" });
    } catch (error) {
      setMessage("Something went wrong ❌");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-6">
      <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-lg">
        <h1 className="text-2xl font-bold mb-6 text-center">
          AI Automation Dashboard
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg"
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg"
            required
          />

          <textarea
            name="task"
            placeholder="Describe Automation Task..."
            value={form.task}
            onChange={handleChange}
            className="w-full border p-2 rounded-lg"
            required
          />

          <button
            type="submit"
            className="w-full bg-black text-white p-2 rounded-lg hover:bg-slate-800"
          >
            Trigger Automation
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-sm font-medium">{message}</p>
        )}
      </div>
    </div>
  );
}