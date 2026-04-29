"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";

interface UserData {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: string;
}

function getInitialUser(): UserData | null {
  if (typeof window === "undefined") return null;
  const userData = localStorage.getItem("codesphere-user");
  if (userData) return JSON.parse(userData);
  return null;
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user] = useState<UserData | null>(getInitialUser);

  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex flex-1 flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} user={user} />
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
