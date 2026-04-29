"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "@/hooks/use-locale";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Send, Bot, User, Code2, Sparkles, Loader2 } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AIAssistantPage() {
  const { t } = useLocale();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      content:
        "Hello! I'm your AI coding assistant. I can help you with:\n\n- Explaining programming concepts\n- Debugging your code\n- Answering coding questions\n- Reviewing your code for improvements\n\nWhat would you like to learn about today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<"chat" | "review">("chat");
  const [codeForReview, setCodeForReview] = useState("");
  const [reviewResult, setReviewResult] = useState("");
  const [reviewLoading, setReviewLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: input.trim(), type: "chat" }),
      });
      const data = await res.json();

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.response || "I apologize, but I couldn't generate a response. Please try again.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Sorry, I encountered an error. Please make sure the AI service is configured properly.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    if (!codeForReview.trim() || reviewLoading) return;
    setReviewLoading(true);
    setReviewResult("");

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: codeForReview, type: "review" }),
      });
      const data = await res.json();
      setReviewResult(data.response || "Could not analyze the code.");
    } catch {
      setReviewResult("Error: Could not connect to the AI service.");
    } finally {
      setReviewLoading(false);
    }
  };

  const quickQuestions = [
    "What is a for loop?",
    "Explain Python decorators",
    "How does async/await work?",
    "What is machine learning?",
    "Explain OOP concepts",
  ];

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("ai.title")}</h1>
        <div className="flex gap-2">
          <Button
            variant={activeTab === "chat" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setActiveTab("chat")}
            className="gap-2"
          >
            <Bot className="h-4 w-4" />
            Chat
          </Button>
          <Button
            variant={activeTab === "review" ? "primary" : "secondary"}
            size="sm"
            onClick={() => setActiveTab("review")}
            className="gap-2"
          >
            <Code2 className="h-4 w-4" />
            {t("ai.codeReview")}
          </Button>
        </div>
      </div>

      {activeTab === "chat" ? (
        <Card className="flex h-[calc(100vh-220px)] flex-col overflow-hidden">
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                <div
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                    msg.role === "assistant"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 dark:bg-gray-700"
                  }`}
                >
                  {msg.role === "assistant" ? (
                    <Bot className="h-4 w-4" />
                  ) : (
                    <User className="h-4 w-4" />
                  )}
                </div>
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                    msg.role === "user"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-200"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-600 text-white">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="rounded-2xl bg-gray-100 px-4 py-3 dark:bg-gray-800">
                  <Loader2 className="h-4 w-4 animate-spin" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick questions */}
          <div className="border-t border-gray-200 px-4 py-2 dark:border-gray-800">
            <div className="flex flex-wrap gap-2">
              {quickQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => {
                    setInput(q);
                  }}
                  className="rounded-full border border-gray-200 px-3 py-1 text-xs text-gray-600 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-400 dark:hover:bg-gray-800"
                >
                  <Sparkles className="mr-1 inline h-3 w-3" />
                  {q}
                </button>
              ))}
            </div>
          </div>

          {/* Input */}
          <div className="border-t border-gray-200 p-4 dark:border-gray-800">
            <div className="flex gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && handleSend()}
                placeholder={t("ai.placeholder")}
                className="flex-1 rounded-lg border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-blue-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800"
              />
              <Button onClick={handleSend} disabled={loading || !input.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid gap-4 lg:grid-cols-2">
          <Card>
            <CardHeader>
              <h2 className="font-bold">{t("ai.pasteCode")}</h2>
            </CardHeader>
            <CardContent>
              <textarea
                value={codeForReview}
                onChange={(e) => setCodeForReview(e.target.value)}
                className="w-full rounded-lg border border-gray-200 bg-gray-900 p-4 font-mono text-sm text-gray-100 dark:border-gray-700"
                rows={20}
                placeholder="Paste your code here for AI review..."
              />
              <Button
                className="mt-4 gap-2"
                onClick={handleReview}
                disabled={reviewLoading || !codeForReview.trim()}
              >
                <Sparkles className="h-4 w-4" />
                {reviewLoading ? t("ai.analyzing") : t("ai.review")}
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <h2 className="font-bold">Review Results</h2>
            </CardHeader>
            <CardContent>
              {reviewResult ? (
                <div className="whitespace-pre-wrap text-sm text-gray-700 dark:text-gray-300">
                  {reviewResult}
                </div>
              ) : (
                <p className="text-sm text-gray-500">
                  Paste your code and click &quot;Review&quot; to get AI-powered feedback on your code quality, potential bugs, and improvements.
                </p>
              )}
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
