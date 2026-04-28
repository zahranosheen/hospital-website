"use client";

import { useState } from "react";

export default function Contact() {
  const [message, setMessage] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();
    setMessage("Message Sent Successfully!");
  };

  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold mb-6">Contact Us</h1>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
        <input
          type="text"
          placeholder="Name"
          className="w-full p-2 border"
        />
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border"
        />
        <textarea
          placeholder="Message"
          className="w-full p-2 border"
        />

        <button className="bg-blue-700 text-white px-4 py-2">
          Send
        </button>
      </form>

      <p className="mt-4 text-green-600">{message}</p>
    </div>
  );
}