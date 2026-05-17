interface User {
  id: number;
  name: string;
  email: string;
}

export default function UserCard({ user }: { user: User }) {
  return (
    <div className="bg-gray-100 p-5 rounded-2xl shadow-md border">
      <h3 className="text-xl text-black font-semibold">{user.name}</h3>

      <p className="text-gray-800">{user.email}</p>

      <div className="mt-3 text-sm text-gray-700">User ID: {user.id}</div>
    </div>
  );
}
