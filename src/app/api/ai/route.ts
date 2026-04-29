import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { message, type } = await request.json();

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    if (type === "review") {
      const review = generateCodeReview(message);
      return NextResponse.json({ response: review });
    }

    const response = generateChatResponse(message);
    return NextResponse.json({ response });
  } catch (error) {
    console.error("AI error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

function generateChatResponse(message: string): string {
  const lower = message.toLowerCase();

  if (lower.includes("for loop") || lower.includes("loop")) {
    return `A **for loop** is used to repeat a block of code a specific number of times.

**Python:**
\`\`\`python
for i in range(5):
    print(i)  # Prints 0, 1, 2, 3, 4
\`\`\`

**JavaScript:**
\`\`\`javascript
for (let i = 0; i < 5; i++) {
    console.log(i);  // Prints 0, 1, 2, 3, 4
}
\`\`\`

**C++:**
\`\`\`cpp
for (int i = 0; i < 5; i++) {
    cout << i << endl;
}
\`\`\`

The key parts are:
1. **Initialization** - starting point
2. **Condition** - when to stop
3. **Increment** - how to move forward`;
  }

  if (lower.includes("decorator")) {
    return `**Python Decorators** are functions that modify the behavior of other functions.

\`\`\`python
def timer(func):
    import time
    def wrapper(*args, **kwargs):
        start = time.time()
        result = func(*args, **kwargs)
        end = time.time()
        print(f"{func.__name__} took {end-start:.4f}s")
        return result
    return wrapper

@timer
def slow_function():
    import time
    time.sleep(1)
    return "Done!"

slow_function()  # Prints: slow_function took 1.00XXs
\`\`\`

Decorators are commonly used for:
- Logging
- Authentication
- Caching
- Rate limiting`;
  }

  if (lower.includes("async") || lower.includes("await")) {
    return `**Async/Await** allows you to write asynchronous code that looks synchronous.

**JavaScript:**
\`\`\`javascript
async function fetchData() {
    try {
        const response = await fetch('https://api.example.com/data');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error('Error:', error);
    }
}
\`\`\`

**Python:**
\`\`\`python
import asyncio

async def fetch_data():
    await asyncio.sleep(1)  # Simulate async operation
    return "Data fetched!"

async def main():
    result = await fetch_data()
    print(result)

asyncio.run(main())
\`\`\`

Key concepts:
- \`async\` marks a function as asynchronous
- \`await\` pauses execution until the promise/coroutine resolves
- Non-blocking: other code can run while waiting`;
  }

  if (lower.includes("machine learning") || lower.includes("ml")) {
    return `**Machine Learning** is a subset of AI where computers learn from data.

**Types of ML:**
1. **Supervised Learning** - Learn from labeled data (classification, regression)
2. **Unsupervised Learning** - Find patterns in unlabeled data (clustering)
3. **Reinforcement Learning** - Learn through trial and error

**Getting Started:**
\`\`\`python
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier

# Split data
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2)

# Train model
model = RandomForestClassifier()
model.fit(X_train, y_train)

# Evaluate
accuracy = model.score(X_test, y_test)
print(f"Accuracy: {accuracy:.2f}")
\`\`\`

Start with:
1. Learn Python well
2. Study linear algebra and statistics basics
3. Take the AI & ML course on CodeSphere!`;
  }

  if (lower.includes("oop") || lower.includes("object")) {
    return `**Object-Oriented Programming (OOP)** organizes code around objects.

**4 Pillars of OOP:**

1. **Encapsulation** - Bundle data and methods together
2. **Inheritance** - Create new classes based on existing ones
3. **Polymorphism** - Same interface, different implementations
4. **Abstraction** - Hide complex details, show only essentials

\`\`\`python
class Animal:
    def __init__(self, name):
        self.name = name
    
    def speak(self):
        raise NotImplementedError

class Dog(Animal):
    def speak(self):
        return f"{self.name} says Woof!"

class Cat(Animal):
    def speak(self):
        return f"{self.name} says Meow!"

pets = [Dog("Rex"), Cat("Whiskers")]
for pet in pets:
    print(pet.speak())
\`\`\``;
  }

  return `Great question! Here's what I can help you with:

- **Programming concepts** (loops, functions, OOP, etc.)
- **Debugging** your code
- **Explaining** algorithms and data structures
- **Language-specific** questions (Python, JavaScript, C++, etc.)
- **AI/ML** concepts and implementation
- **Best practices** for coding

Feel free to ask anything specific, and I'll provide a detailed explanation with code examples!

You can also try the **Code Review** tab to get feedback on your code.`;
}

function generateCodeReview(code: string): string {
  const issues: string[] = [];
  const suggestions: string[] = [];

  if (code.length < 10) {
    return "Please provide a longer code snippet for a meaningful review.";
  }

  if (!code.includes("//") && !code.includes("#") && !code.includes("/*")) {
    suggestions.push("Consider adding comments to explain complex logic.");
  }

  if (code.includes("var ")) {
    issues.push("Use `let` or `const` instead of `var` for better scoping.");
  }

  if (code.includes("== ") && !code.includes("===")) {
    issues.push("Use strict equality (`===`) instead of loose equality (`==`) to avoid type coercion bugs.");
  }

  if (code.includes("console.log")) {
    suggestions.push("Remove `console.log` statements before deploying to production.");
  }

  if (code.includes("eval(")) {
    issues.push("Avoid using `eval()` — it poses security risks and performance issues.");
  }

  if (code.includes("any")) {
    suggestions.push("Avoid using `any` type in TypeScript. Use specific types for better type safety.");
  }

  if (code.length > 200 && !code.includes("function") && !code.includes("def ") && !code.includes("class ")) {
    suggestions.push("Consider breaking the code into smaller functions for better readability and reusability.");
  }

  let result = "## Code Review Results\n\n";

  if (issues.length > 0) {
    result += "### Issues Found:\n";
    issues.forEach((issue, i) => {
      result += `${i + 1}. ${issue}\n`;
    });
    result += "\n";
  }

  if (suggestions.length > 0) {
    result += "### Suggestions:\n";
    suggestions.forEach((suggestion, i) => {
      result += `${i + 1}. ${suggestion}\n`;
    });
    result += "\n";
  }

  if (issues.length === 0 && suggestions.length === 0) {
    result += "Your code looks clean! Here are some general best practices:\n\n";
    result += "1. Keep functions small and focused on a single task\n";
    result += "2. Use meaningful variable and function names\n";
    result += "3. Handle errors gracefully with try/catch blocks\n";
    result += "4. Write unit tests for critical functionality\n";
    result += "5. Follow the DRY principle (Don't Repeat Yourself)\n";
  }

  result += "\n### Overall Assessment:\n";
  result += issues.length === 0
    ? "Good job! The code follows most best practices."
    : `Found ${issues.length} issue(s) to fix. Address these to improve code quality.`;

  return result;
}
