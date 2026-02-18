import { useEffect, useMemo, useState } from "react";
import { Input } from "./ui/input";
import { CardHeader } from "./ui/card";

const users = [
  { id: 1, name: "John Smith" },
  { id: 2, name: "Johnny Walker" },
  { id: 3, name: "Alice Johnson" },
  { id: 4, name: "Michael Brown" },
  { id: 5, name: "Emily Davis" },
  { id: 6, name: "David Wilson" },
  { id: 7, name: "Sophia Taylor" },
  { id: 8, name: "Daniel Anderson" },
  { id: 9, name: "Olivia Thomas" },
  { id: 10, name: "James Martinez" },
  { id: 11, name: "Isabella Moore" },
];


export default function SearchFilterList() {
  const [searchTeam, setSearchTeam] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("")

  const filterUsers = useMemo(() => {
    return users.filter(user =>
      user.name.toLowerCase().includes(searchTeam.toLowerCase())
    );
  }, [searchTeam]);

  useEffect(()=>{
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTeam)
    }, 300);

    return () => clearTimeout(timer)
  },[searchTeam])

  return (
    <div className="max-w-md mx-auto p-5 space-y-4">
      <h2 className="text-xl font-semibold text-center">
        Search Users
      </h2>

      <Input
        placeholder="Enter the name"
        value={searchTeam}
        onChange={(e) => setSearchTeam(e.target.value)}
      />

      {filterUsers.length === 0 ? (
        <p className="text-center text-gray-500">
          No results found
        </p>
      ) : (
        <CardHeader className="space-y-2 grid-cols-4  justify-center items-center">
          {filterUsers.map((user) => (
            <div
              key={user.id}
              className="p-2 border rounded-md"
            >
              {user.name}
            </div>
          ))}
        </CardHeader>
      )}
    </div>
  );
}
