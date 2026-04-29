import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { code, language } = await request.json();

    if (!code || !language) {
      return NextResponse.json({ error: "Code and language are required" }, { status: 400 });
    }

    const output = simulateExecution(code, language);
    return NextResponse.json({ output });
  } catch (error) {
    console.error("Code execution error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

function simulateExecution(code: string, language: string): string {
  if (language === "javascript") {
    try {
      const logs: string[] = [];
      const mockConsole = {
        log: (...args: unknown[]) => logs.push(args.map(String).join(" ")),
      };
      const fn = new Function("console", code);
      fn(mockConsole);
      return logs.join("\n") || "Code executed successfully (no output).";
    } catch (error) {
      return `Error: ${error instanceof Error ? error.message : String(error)}`;
    }
  }

  if (language === "python") {
    const printRegex = /print\s*\((.*?)\)/g;
    const outputs: string[] = [];
    let match;

    while ((match = printRegex.exec(code)) !== null) {
      let content = match[1].trim();
      content = content.replace(/^f?["']|["']$/g, "");
      content = content.replace(/\{([^}]+)\}/g, (_, expr) => {
        const numMatch = code.match(new RegExp(`${expr.trim()}\\s*=\\s*(.+)`));
        return numMatch ? numMatch[1].trim() : expr;
      });
      outputs.push(content);
    }

    if (outputs.length > 0) {
      return outputs.join("\n");
    }

    return "Code executed successfully. Note: For full Python execution, configure a Python runtime backend.\nThe built-in simulator can process basic print() statements.";
  }

  if (language === "cpp") {
    const coutRegex = /cout\s*<<\s*(.*?)\s*(?:<<\s*endl|;)/g;
    const outputs: string[] = [];
    let match;

    while ((match = coutRegex.exec(code)) !== null) {
      const content = match[1]
        .replace(/"/g, "")
        .replace(/\s*<<\s*/g, "")
        .trim();
      outputs.push(content);
    }

    if (outputs.length > 0) {
      return outputs.join("\n");
    }

    return "Code executed successfully. Note: For full C++ execution, configure a C++ compiler backend.\nThe built-in simulator can process basic cout statements.";
  }

  return `Language "${language}" is not supported for execution yet.`;
}
