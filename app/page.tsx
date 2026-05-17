"use client";

import { useState } from "react";

import CreateUserForm from "@/src/components/CreateUserForm";
import UserList from "@/src/components/UserList";

export default function Home() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const refreshUsers = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <main className="min-h-screen bg-black p-10">
      <div className="max-w-5xl mx-auto space-y-8">
        <div>
          <h1 className="text-5xl font-bold">User Management</h1>

          <p className="text-gray-400 mt-2">
            Next.js + Express + Sequelize + MySQL
          </p>
        </div>

        <CreateUserForm refreshUsers={refreshUsers} />

        <UserList refreshTrigger={refreshTrigger} />
      </div>
    </main>
  );
}
