"use client";

import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Users, BookOpen, Award, TrendingUp } from "lucide-react";

export default function AdminPage() {
  const stats = [
    { label: "Total Users", value: "1,234", icon: Users, color: "bg-blue-500", change: "+12%" },
    { label: "Total Courses", value: "6", icon: BookOpen, color: "bg-green-500", change: "+2" },
    { label: "Certificates Issued", value: "567", icon: Award, color: "bg-purple-500", change: "+45" },
    { label: "Active Today", value: "89", icon: TrendingUp, color: "bg-orange-500", change: "+5%" },
  ];

  return (
    <div className="animate-fade-in space-y-6">
      <h1 className="text-2xl font-bold">Admin Dashboard</h1>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardContent className="flex items-center gap-4">
              <div className={`${stat.color} rounded-lg p-3`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-green-600">{stat.change}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="font-bold">Recent Enrollments</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { user: "Ahmed Hassan", course: "Python for Beginners", time: "2h ago" },
                { user: "Sarah Johnson", course: "JavaScript Essentials", time: "5h ago" },
                { user: "Mohamed Ali", course: "AI & ML Fundamentals", time: "1d ago" },
                { user: "Lisa Mueller", course: "HTML & CSS", time: "1d ago" },
              ].map((item) => (
                <div key={`${item.user}-${item.course}`} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                  <div>
                    <p className="font-medium">{item.user}</p>
                    <p className="text-xs text-gray-500">{item.course}</p>
                  </div>
                  <span className="text-xs text-gray-400">{item.time}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="font-bold">Popular Courses</h2>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { name: "Python for Beginners", enrolled: 456, icon: "🐍" },
                { name: "JavaScript Essentials", enrolled: 321, icon: "⚡" },
                { name: "HTML & CSS Fundamentals", enrolled: 289, icon: "🌐" },
                { name: "AI & ML Fundamentals", enrolled: 198, icon: "🤖" },
              ].map((course) => (
                <div key={course.name} className="flex items-center justify-between rounded-lg border border-gray-200 p-3 dark:border-gray-700">
                  <div className="flex items-center gap-3">
                    <span className="text-xl">{course.icon}</span>
                    <span className="font-medium">{course.name}</span>
                  </div>
                  <span className="text-sm text-gray-500">{course.enrolled} students</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
