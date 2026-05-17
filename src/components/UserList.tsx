"use client";

import { useEffect, useState } from "react";
import API from "@/src/services/api";
import UserCard from "./UserCard";

interface User {
  id: number;
  name: string;
  email: string;
}

interface Props {
  refreshTrigger: number;
}

export default function UserList({ refreshTrigger }: Props) {
  const [users, setUsers] = useState<User[]>([]);

  const fetchUsers = async () => {
    try {
      const response = await API.get("/users");
      setUsers(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [refreshTrigger]);

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}
