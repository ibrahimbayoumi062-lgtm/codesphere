"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";

const sampleUsers = [
  { id: "1", name: "Admin", email: "admin@codesphere.com", role: "admin", xp: 0, level: 1, createdAt: "2025-01-01" },
  { id: "2", name: "Demo User", email: "demo@codesphere.com", role: "user", xp: 250, level: 3, createdAt: "2025-01-15" },
  { id: "3", name: "Ahmed Hassan", email: "ahmed@example.com", role: "user", xp: 2450, level: 25, createdAt: "2025-02-01" },
  { id: "4", name: "Sarah Johnson", email: "sarah@example.com", role: "user", xp: 2100, level: 22, createdAt: "2025-02-10" },
];

export default function AdminUsersPage() {
  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">Manage Users</h1>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800">
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Email</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Role</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">XP</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Level</th>
                <th className="px-6 py-3 text-left text-xs font-medium uppercase text-gray-500">Joined</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
              {sampleUsers.map((user) => (
                <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <span className="font-medium">{user.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{user.email}</td>
                  <td className="px-6 py-4">
                    <Badge variant={user.role === "admin" ? "danger" : "default"}>{user.role}</Badge>
                  </td>
                  <td className="px-6 py-4 font-medium text-blue-600">{user.xp}</td>
                  <td className="px-6 py-4">{user.level}</td>
                  <td className="px-6 py-4 text-sm text-gray-500">{user.createdAt}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
