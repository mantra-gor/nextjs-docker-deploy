"use client";

import { useState } from "react";
import API from "@/src/services/api";

interface Props {
  refreshUsers: () => void;
}

export default function CreateUserForm({ refreshUsers }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});

  const validateForm = (): boolean => {
    const newErrors: { name?: string; email?: string } = {};

    // Validate name
    if (!name.trim()) {
      newErrors.name = "Name is required";
    }

    // Validate email
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    try {
      await API.post("/users", {
        name,
        email,
      });

      setName("");
      setEmail("");
      setErrors({});

      refreshUsers();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-gray-100 p-6 rounded-2xl shadow-md space-y-4"
    >
      <h2 className="text-2xl text-black font-bold">Create User</h2>

      <input
        type="text"
        placeholder="Name"
        className={`w-full text-black border p-3 rounded-xl ${
          errors.name ? "border-red-500 bg-red-50" : ""
        }`}
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

      <input
        type="email"
        placeholder="Email"
        className={`w-full text-black border p-3 rounded-xl ${
          errors.email ? "border-red-500 bg-red-50" : ""
        }`}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}

      <button
        type="submit"
        className="bg-black text-white px-5 py-3 rounded-xl w-full hover:opacity-90"
      >
        Create User
      </button>
    </form>
  );
}
