"use client";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function AdminTeamPage() {
  const [team, setTeam] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchTeam();
  }, []);

  function fetchTeam() {
    setLoading(true);
    fetch("/api/teams")
      .then(res => res.json())
      .then(data => {
        setTeam(data);
        setLoading(false);
      });
  }

  async function handleDelete(id: string) {
    await fetch(`/api/teams?id=${id}`, { method: "DELETE" });
    setMessage("Team member deleted!");
    fetchTeam();
    setTimeout(() => setMessage(""), 2000);
  }

  return (
    <div className="max-w-4xl mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4">Team Members</h2>
      {message && <div className="mb-4 text-green-600">{message}</div>}
      <div className="overflow-x-auto">
        {loading ? (
          <LoadingSpinner /> 
        ) : (
          <table className="min-w-full border text-sm">
            <thead>
              <tr className="bg-muted">
                <th className="p-2 border">Name</th>
                <th className="p-2 border">Role</th>
                <th className="p-2 border">Department</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {team.map(member => (
                <tr key={member.id}>
                  <td className="p-2 border">{member.name}</td>
                  <td className="p-2 border">{member.role}</td>
                  <td className="p-2 border">{member.department}</td>
                  <td className="p-2 border">
                    <Link href={`/admin/team/edit/${member.id}`}><Button size="sm" variant="outline">Edit</Button></Link>
                    <Button size="sm" variant="destructive" className="ml-2" onClick={() => handleDelete(member.id)}>Delete</Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
} 