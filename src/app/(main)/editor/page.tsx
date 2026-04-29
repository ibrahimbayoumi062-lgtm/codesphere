"use client";

import { useState, useCallback } from "react";
import { useLocale } from "@/hooks/use-locale";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Play, Trash2, Copy } from "lucide-react";
import dynamic from "next/dynamic";

const MonacoEditor = dynamic(() => import("@monaco-editor/react"), {
  ssr: false,
  loading: () => <div className="h-[500px] animate-pulse rounded bg-gray-800" />,
});

const defaultCode: Record<string, string> = {
  python: `# Python - Welcome to CodeSphere!
# Try running this code

def fibonacci(n):
    """Generate Fibonacci sequence up to n terms"""
    sequence = []
    a, b = 0, 1
    for _ in range(n):
        sequence.append(a)
        a, b = b, a + b
    return sequence

# Generate first 10 Fibonacci numbers
result = fibonacci(10)
print("Fibonacci sequence:", result)
print("Sum:", sum(result))
`,
  javascript: `// JavaScript - Welcome to CodeSphere!
// Try running this code

function reverseString(str) {
  return str.split('').reverse().join('');
}

function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === reverseString(cleaned);
}

// Test palindrome checker
const words = ['racecar', 'hello', 'level', 'world', 'madam'];
words.forEach(word => {
  console.log(\`"\${word}" is \${isPalindrome(word) ? '' : 'not '}a palindrome\`);
});
`,
  cpp: `// C++ - Welcome to CodeSphere!
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int main() {
    vector<int> numbers = {5, 2, 8, 1, 9, 3, 7, 4, 6};
    
    cout << "Original: ";
    for (int n : numbers) cout << n << " ";
    cout << endl;
    
    sort(numbers.begin(), numbers.end());
    
    cout << "Sorted:   ";
    for (int n : numbers) cout << n << " ";
    cout << endl;
    
    cout << "Min: " << numbers.front() << endl;
    cout << "Max: " << numbers.back() << endl;
    
    return 0;
}
`,
};

export default function EditorPage() {
  const { t } = useLocale();
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState(defaultCode.python);
  const [output, setOutput] = useState("");
  const [running, setRunning] = useState(false);

  const handleRun = useCallback(async () => {
    setRunning(true);
    setOutput("");

    try {
      const res = await fetch("/api/code/run", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, language }),
      });
      const data = await res.json();
      setOutput(data.output || data.error || "No output");
    } catch {
      setOutput("Error: Could not execute code. The code execution service may not be configured.");
    } finally {
      setRunning(false);
    }
  }, [code, language]);

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    setCode(defaultCode[lang] || "");
    setOutput("");
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
  };

  const languages = [
    { value: "python", label: "Python", icon: "🐍" },
    { value: "javascript", label: "JavaScript", icon: "⚡" },
    { value: "cpp", label: "C++", icon: "⚙️" },
  ];

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">{t("editor.title")}</h1>
        <div className="flex items-center gap-2">
          {languages.map((lang) => (
            <Button
              key={lang.value}
              variant={language === lang.value ? "primary" : "secondary"}
              size="sm"
              onClick={() => handleLanguageChange(lang.value)}
              className="gap-1"
            >
              <span>{lang.icon}</span>
              {lang.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* Editor */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-gray-200 bg-gray-800 px-4 py-2 dark:border-gray-700">
            <span className="text-sm font-medium text-gray-300">
              {languages.find((l) => l.value === language)?.label}
            </span>
            <div className="flex gap-1">
              <button onClick={handleCopy} className="rounded p-1.5 hover:bg-gray-700" title="Copy">
                <Copy className="h-4 w-4 text-gray-400" />
              </button>
              <button onClick={() => setCode(defaultCode[language] || "")} className="rounded p-1.5 hover:bg-gray-700" title="Reset">
                <Trash2 className="h-4 w-4 text-gray-400" />
              </button>
            </div>
          </div>
          <MonacoEditor
            height="500px"
            language={language === "cpp" ? "cpp" : language}
            theme="vs-dark"
            value={code}
            onChange={(value) => setCode(value || "")}
            options={{
              fontSize: 14,
              minimap: { enabled: false },
              lineNumbers: "on",
              roundedSelection: true,
              scrollBeyondLastLine: false,
              automaticLayout: true,
              padding: { top: 12 },
            }}
          />
        </Card>

        {/* Output */}
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-gray-200 bg-gray-800 px-4 py-2 dark:border-gray-700">
            <span className="text-sm font-medium text-gray-300">{t("editor.output")}</span>
            <Button
              size="sm"
              onClick={handleRun}
              disabled={running}
              className="gap-2"
            >
              <Play className="h-4 w-4" />
              {running ? t("editor.running") : t("editor.run")}
            </Button>
          </div>
          <div className="h-[500px] overflow-auto bg-gray-900 p-4 font-mono text-sm text-green-400">
            {output ? (
              <pre className="whitespace-pre-wrap bg-transparent text-green-400">{output}</pre>
            ) : (
              <p className="text-gray-500">Click &quot;Run&quot; to execute your code...</p>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}
