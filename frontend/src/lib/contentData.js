// ─── Hardcoded Content Bodies for all 12 subjects ────────────────────────────

export const contentBodies = {
  1: {
    sections: [
      {
        heading: "Chapter 1 – Python Basics",
        body: `Python is a high-level, interpreted, general-purpose programming language. It emphasizes code readability through its use of significant indentation.

Variables and Data Types:
• int, float, str, bool, list, tuple, dict, set
• Dynamic typing: x = 10 (int), x = "hello" (str) — no declaration needed
• Type conversion: int("42"), str(3.14), float("3.14")

Control Flow:
• if / elif / else — conditional branching
• for loop: for i in range(10): — iterates 0 to 9
• while loop: while condition: — runs until condition is False
• break, continue, pass — loop control keywords

Input / Output:
• print("Hello World")     # output
• name = input("Enter name: ")  # input always returns string`,
      },
      {
        heading: "Chapter 2 – Functions & OOP",
        body: `Functions:
• def greet(name): return f"Hello {name}"
• *args for variable positional args, **kwargs for keyword args
• Lambda: square = lambda x: x**2
• Decorators: @staticmethod, @classmethod, custom @decorator

Object-Oriented Programming:
• class Car:
    def __init__(self, brand): self.brand = brand
    def drive(self): return f"{self.brand} is moving"

• Inheritance: class ElectricCar(Car):
• super().__init__() — call parent constructor
• Encapsulation: _protected, __private name mangling
• Polymorphism: method overriding in subclasses
• Magic methods: __str__, __len__, __add__, __eq__`,
      },
      {
        heading: "Chapter 3 – File I/O & Libraries",
        body: `File Handling:
• with open("file.txt", "r") as f: data = f.read()
• Modes: "r" (read), "w" (write), "a" (append), "rb" (binary read)
• f.readlines() returns list of lines

NumPy:
• import numpy as np
• np.array([1,2,3]) — creates ndarray
• np.zeros((3,3)), np.ones((2,4)), np.arange(0,10,2)
• Array operations are vectorized (faster than loops)
• np.dot(a, b) — matrix multiplication

Pandas:
• import pandas as pd
• df = pd.read_csv("data.csv")
• df.head(), df.describe(), df.info()
• df["column"].value_counts()
• df.groupby("col").mean()
• df.dropna(), df.fillna(0)

Project Ideas:
• Student grade calculator with CSV output
• Simple chatbot using if-else logic
• File organizer script using os + shutil
• Data analysis dashboard with matplotlib`,
      },
    ],
  },

  2: {
    sections: [
      {
        heading: "Chapter 1 – C Fundamentals",
        body: `C is a procedural, low-level programming language that provides direct access to memory through pointers. It is the foundation for operating systems, embedded systems, and compilers.

Basic Structure:
#include <stdio.h>
int main() {
    printf("Hello World\\n");
    return 0;
}

Data Types:
• int (4 bytes), char (1 byte), float (4 bytes), double (8 bytes)
• unsigned int, long int, short int
• sizeof(int) — returns size in bytes

Format Specifiers:
• %d (int), %f (float), %c (char), %s (string), %p (pointer address)

Operators:
• Arithmetic: +, -, *, /, % (modulo)
• Relational: ==, !=, <, >, <=, >=
• Logical: && (AND), || (OR), ! (NOT)
• Bitwise: & (AND), | (OR), ^ (XOR), ~ (NOT), << (left shift), >> (right shift)`,
      },
      {
        heading: "Chapter 2 – Pointers & Memory",
        body: `Pointers:
• int x = 10; int *p = &x;  // p stores address of x
• *p = 20;  // dereferences pointer, changes x to 20
• Pointer arithmetic: p++ moves to next int (4 bytes forward)
• NULL pointer: int *p = NULL;  // safe default

Arrays:
• int arr[5] = {1, 2, 3, 4, 5};
• Array name is a pointer to first element
• arr[i] == *(arr + i) — equivalent notations

Strings:
• char str[] = "Hello";  // null-terminated char array
• strlen(), strcpy(), strcat(), strcmp() from <string.h>

Dynamic Memory (stdlib.h):
• int *p = (int*) malloc(5 * sizeof(int));  // allocate
• p = (int*) realloc(p, 10 * sizeof(int));  // resize
• free(p);  // always free to avoid memory leaks
• calloc(n, size) — allocates AND initializes to zero

Structs:
struct Student {
    char name[50];
    int age;
    float gpa;
};
struct Student s1 = {"Alice", 20, 3.8};
printf("%s is %d years old\\n", s1.name, s1.age);`,
      },
      {
        heading: "Chapter 3 – File Handling & Practice",
        body: `File Operations:
• FILE *fp = fopen("data.txt", "r");
• fgets(buffer, size, fp) — read line
• fprintf(fp, "Name: %s\\n", name) — write formatted
• fclose(fp) — always close after use
• feof(fp) — check end of file

Common Practice Problems:
1. Fibonacci series using recursion
2. Reverse a string in-place using pointers
3. Matrix multiplication with 2D arrays
4. Linked list implementation (struct Node with *next)
5. Binary search on sorted array

Compilation:
• gcc program.c -o output
• gcc -Wall program.c — enable all warnings
• Compile steps: Preprocessing → Compilation → Assembly → Linking`,
      },
    ],
  },

  3: {
    sections: [
      {
        heading: "Chapter 1 – Java Core Concepts",
        body: `Java is a strongly-typed, object-oriented language that follows the "Write Once, Run Anywhere" principle via the JVM (Java Virtual Machine).

Basic Program:
public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Campus Connector!");
    }
}

Primitive Types: byte, short, int, long, float, double, boolean, char
Wrapper Classes: Integer, Double, Boolean — allow primitives in Collections

String Class:
• String s = "hello";
• s.length(), s.toUpperCase(), s.substring(0,3)
• s.equals("hello") — NEVER use == for strings
• StringBuilder sb = new StringBuilder(); sb.append("text"); sb.toString();`,
      },
      {
        heading: "Chapter 2 – OOP & Collections",
        body: `Classes & Inheritance:
public class Animal {
    protected String name;
    public Animal(String name) { this.name = name; }
    public String sound() { return "..."; }
}
public class Dog extends Animal {
    public Dog(String name) { super(name); }
    @Override public String sound() { return "Woof!"; }
}

Interfaces:
interface Flyable { void fly(); }
class Bird implements Flyable { public void fly() { ... } }

Collections Framework:
• ArrayList<String> list = new ArrayList<>();  list.add("Java");
• HashMap<String, Integer> map = new HashMap<>();  map.put("score", 95);
• HashSet<Integer> set = new HashSet<>();  — no duplicates
• LinkedList for queue/stack operations

Streams (Java 8+):
List<Integer> nums = Arrays.asList(1,2,3,4,5);
int sum = nums.stream().filter(n -> n > 2).mapToInt(Integer::intValue).sum();`,
      },
      {
        heading: "Chapter 3 – Exception Handling & JDBC",
        body: `Exception Handling:
try {
    int result = 10 / 0;
} catch (ArithmeticException e) {
    System.out.println("Error: " + e.getMessage());
} finally {
    System.out.println("Always runs");
}

Custom Exception:
class InvalidAgeException extends Exception {
    public InvalidAgeException(String msg) { super(msg); }
}

Multithreading:
• class MyThread extends Thread { public void run() { ... } }
• new MyThread().start();
• Runnable interface for lambda: Thread t = new Thread(() -> { ... });
• synchronized keyword prevents race conditions

JDBC (Database):
Connection con = DriverManager.getConnection(url, user, pass);
PreparedStatement ps = con.prepareStatement("SELECT * FROM students WHERE id=?");
ps.setInt(1, 101);
ResultSet rs = ps.executeQuery();
while (rs.next()) { System.out.println(rs.getString("name")); }`,
      },
    ],
  },

  4: {
    sections: [
      {
        heading: "Chapter 1 – C# & .NET Fundamentals",
        body: `C# (C-Sharp) is a modern, type-safe, object-oriented language developed by Microsoft for the .NET ecosystem.

Basic Syntax:
using System;
class Program {
    static void Main() {
        Console.WriteLine("Hello from C#!");
        string name = Console.ReadLine();
        Console.WriteLine($"Hi {name}");  // string interpolation
    }
}

var Keyword:
var x = 10;  // compiler infers int
var msg = "hello";  // compiler infers string

Namespaces:
namespace CampusApp {
    class Student { public string Name { get; set; } }
}

Properties (getters/setters):
class Person {
    private int _age;
    public int Age {
        get { return _age; }
        set { if (value > 0) _age = value; }
    }
    public string Name { get; set; }  // auto-property
}`,
      },
      {
        heading: "Chapter 2 – LINQ & Delegates",
        body: `LINQ (Language Integrated Query):
int[] nums = { 1, 2, 3, 4, 5, 6 };
var evens = from n in nums where n % 2 == 0 select n;
// OR using method syntax:
var evens2 = nums.Where(n => n % 2 == 0).ToList();
var sum = nums.Sum();  var max = nums.Max();

Delegates:
delegate int MathOp(int a, int b);
MathOp add = (a, b) => a + b;
Console.WriteLine(add(3, 4));  // 7

Action<string> print = Console.WriteLine;
Func<int, int, int> multiply = (a, b) => a * b;

Events:
class Button { public event Action Clicked; public void Click() => Clicked?.Invoke(); }

Async/Await:
async Task<string> FetchDataAsync() {
    await Task.Delay(1000);  // simulates async work
    return "Data fetched!";
}
string result = await FetchDataAsync();`,
      },
      {
        heading: "Chapter 3 – .NET Basics & Windows Forms",
        body: `.NET Runtime:
• CLR (Common Language Runtime) — manages memory, GC, type safety
• BCL (Base Class Library) — System, System.IO, System.Collections
• NuGet — package manager (like npm for .NET)

Generics:
List<string> names = new List<string> { "Alice", "Bob" };
Dictionary<string, int> scores = new Dictionary<string, int> { {"Math", 95} };

File I/O:
string text = File.ReadAllText("notes.txt");
File.WriteAllLines("output.txt", new string[] { "Line 1", "Line 2" });

Windows Forms (WinForms):
• Form — main window; Button, TextBox, Label — controls
• button.Click += (s, e) => MessageBox.Show("Clicked!");
• Application.Run(new MainForm()) — starts event loop

Exception Types:
• NullReferenceException — null object access
• IndexOutOfRangeException — array out of bounds
• InvalidCastException — bad type conversion
• Use nullable types: int? x = null; x.HasValue check`,
      },
    ],
  },

  5: {
    sections: [
      {
        heading: "Chapter 1 – C++ Foundations & OOP",
        body: `C++ is a powerful systems programming language that extends C with object-oriented and generic programming features.

Basic Program:
#include <iostream>
using namespace std;
int main() {
    cout << "Hello C++!" << endl;
    int x; cin >> x;
    return 0;
}

Classes & Access Specifiers:
class BankAccount {
private:
    double balance;
public:
    BankAccount(double b) : balance(b) {}
    void deposit(double amt) { balance += amt; }
    double getBalance() { return balance; }
};

Inheritance:
class SavingsAccount : public BankAccount {
public:
    SavingsAccount(double b) : BankAccount(b) {}
};

Virtual Functions (Polymorphism):
class Shape { public: virtual double area() = 0; };  // pure virtual
class Circle : public Shape {
    double r;
public:
    Circle(double r) : r(r) {}
    double area() override { return 3.14159 * r * r; }
};`,
      },
      {
        heading: "Chapter 2 – STL & Templates",
        body: `Standard Template Library (STL):
Containers:
• vector<int> v = {1,2,3}; v.push_back(4); v.pop_back();
• map<string,int> m; m["score"]=95; m.count("key") checks existence
• set<int> s; s.insert(5); s.find(5) != s.end()
• unordered_map — O(1) average lookup vs map's O(log n)
• stack<int> st; st.push(1); st.top(); st.pop();
• queue<int> q; q.push(1); q.front(); q.pop();
• priority_queue — max-heap by default

Iterators:
for (auto it = v.begin(); it != v.end(); ++it) cout << *it;
for (auto& elem : v) cout << elem;  // range-for (C++11)

Algorithms (#include <algorithm>):
sort(v.begin(), v.end());
reverse(v.begin(), v.end());
find(v.begin(), v.end(), 5);
binary_search(v.begin(), v.end(), 3);
max_element(v.begin(), v.end());

Templates:
template <typename T>
T add(T a, T b) { return a + b; }
// Works for int, double, string — generic programming`,
      },
      {
        heading: "Chapter 3 – Competitive Programming Tips",
        body: `Fast I/O:
ios_base::sync_with_stdio(false);
cin.tie(NULL);  // Essential for competitive programming

Common Patterns:
• Two Pointer: O(n) for sorted pair sums
• Sliding Window: O(n) for subarray max/min problems
• Prefix Sum: precompute cumulative sums for range queries
• Binary Search on Answer: monotone functions, O(log n * f(n))

Useful Macros:
#define pb push_back
#define fi first
#define se second
#define pii pair<int,int>
typedef long long ll;
const int MOD = 1e9+7;

Key Algorithms:
• GCD: __gcd(a, b) or Euclidean algorithm
• Sieve of Eratosthenes: prime generation up to N in O(N log log N)
• Dijkstra: shortest path with priority_queue<pii, vector<pii>, greater<pii>>
• DP memoization: unordered_map or 2D array with -1 initialization

Clean Structure:
int solve() { ... }
int main() {
    int t; cin >> t;
    while (t--) solve();
}`,
      },
    ],
  },

  6: {
    sections: [
      {
        heading: "Chapter 1 – CPU Architecture & ALU",
        body: `Computer architecture defines how a computer's hardware components are organized and how they interact to execute instructions.

Von Neumann Architecture:
• CPU (Processor), Memory (RAM), I/O Devices, Bus
• Stored-program concept: data and instructions in same memory
• Fetch → Decode → Execute → Writeback cycle

CPU Components:
• ALU (Arithmetic Logic Unit): performs arithmetic (+,-,*,/) and logic (AND, OR, XOR, NOT) operations
• Registers: ultra-fast storage inside CPU
  – PC (Program Counter): holds address of next instruction
  – IR (Instruction Register): holds current instruction
  – MAR (Memory Address Register): address to read/write
  – MDR (Memory Data Register): data being read/written
  – Accumulator (ACC): stores results of ALU operations
• Control Unit (CU): directs operations of ALU, registers, and memory

Instruction Set Architecture (ISA):
• RISC (Reduced Instruction Set): fewer, simpler instructions (ARM, MIPS)
• CISC (Complex Instruction Set): many complex instructions (x86, x64)
• Machine code: binary instructions directly executable by CPU
• Assembly language: human-readable representation of machine code`,
      },
      {
        heading: "Chapter 2 – Memory Hierarchy & Pipelining",
        body: `Memory Hierarchy (fastest to slowest):
1. Registers (< 1 ns, bytes)
2. Cache Memory (1-10 ns, MB)
   – L1 Cache: on-chip, per core, ~32KB
   – L2 Cache: on-chip, per core, ~256KB
   – L3 Cache: shared across cores, ~8MB
3. RAM / Main Memory (100 ns, GB)
4. SSD / HDD (μs–ms, TB)

Cache Concepts:
• Cache Hit: data found in cache (fast)
• Cache Miss: data not in cache, fetch from RAM (slow)
• Locality of Reference: temporal (reuse recently accessed) and spatial (access nearby data)
• Replacement Policies: LRU (Least Recently Used), FIFO, Random

Pipelining — 5 Classic Stages:
1. IF — Instruction Fetch
2. ID — Instruction Decode
3. EX — Execute (ALU operation)
4. MEM — Memory Access
5. WB — Write Back (to register)

• Without pipeline: 5 instructions × 5 cycles = 25 cycles
• With pipeline: 5 instructions take ~9 cycles (overlap stages)
• Hazards that stall pipeline: Data hazard, Control hazard, Structural hazard
• Solutions: Forwarding, Branch prediction, NOP insertion`,
      },
      {
        heading: "Chapter 3 – I/O & Bus Architecture",
        body: `Bus Types:
• Data Bus: transfers data (bidirectional, width = word size: 32/64-bit)
• Address Bus: specifies memory location (unidirectional, 32-bit = 4GB addressable)
• Control Bus: carries control signals (read/write, clock, interrupt)

I/O Techniques:
• Programmed I/O: CPU polls device status (wastes CPU cycles)
• Interrupt-Driven I/O: device interrupts CPU when ready (efficient)
• DMA (Direct Memory Access): device transfers data directly to RAM without CPU involvement

Memory Types:
• SRAM (Static RAM): fast, expensive, used in cache
• DRAM (Dynamic RAM): slower, cheap, refreshed periodically
• ROM (Read-Only Memory): non-volatile, stores firmware/BIOS
• Flash Memory: electrically erasable ROM, used in SSDs, USB drives

Number Systems and Codes:
• Binary: base-2 (0,1); 1010₂ = 10₁₀
• Hexadecimal: base-16; FF₁₆ = 255₁₀
• 2's Complement: standard for signed integer representation
• IEEE 754: floating point standard (1 sign + 8 exponent + 23 mantissa bits)`,
      },
    ],
  },

  7: {
    sections: [
      {
        heading: "Chapter 1 – HTML5 Tags & Structure",
        body: `HTML (HyperText Markup Language) is the standard markup language for creating web pages.

Document Structure:
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Page</title>
    <link rel="stylesheet" href="styles.css">
</head>
<body>
    <header>...</header>
    <main>...</main>
    <footer>...</footer>
</body>
</html>

Semantic Tags (HTML5):
• <header>, <nav>, <main>, <article>, <section>, <aside>, <footer>
• Use semantic tags for SEO and accessibility

Text Tags:
• <h1>–<h6>: headings (h1 most important, only one per page)
• <p>: paragraph, <br>: line break, <hr>: horizontal rule
• <strong>: bold (semantic), <em>: italic (semantic)
• <blockquote>, <code>, <pre> — for special text

Forms:
<form action="/submit" method="POST">
    <input type="text" name="name" placeholder="Full Name" required>
    <input type="email" name="email">
    <input type="password" name="pwd">
    <select name="lang"><option>English</option></select>
    <textarea rows="4"></textarea>
    <button type="submit">Submit</button>
</form>`,
      },
      {
        heading: "Chapter 2 – CSS3 Flexbox & Grid",
        body: `CSS Selectors:
• Element: p { }, Class: .card { }, ID: #header { }
• Descendant: div p { }, Child: div > p { }, Sibling: h1 + p { }
• Pseudo-class: a:hover { }, button:focus { }, li:nth-child(2) { }
• Pseudo-element: p::before { }, p::after { }

Box Model:
content → padding → border → margin
• box-sizing: border-box; — includes padding+border in width

Flexbox (1D layout):
.container {
    display: flex;
    justify-content: center;  /* horizontal: flex-start, flex-end, space-between */
    align-items: center;      /* vertical: flex-start, flex-end, stretch */
    flex-wrap: wrap;
    gap: 16px;
}
.item { flex: 1; min-width: 200px; }

CSS Grid (2D layout):
.grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);  /* 3 equal columns */
    grid-template-rows: auto 200px auto;
    gap: 24px;
}
.item { grid-column: span 2; }  /* span multiple columns */

Media Queries (Responsive Design):
@media (max-width: 768px) {
    .grid { grid-template-columns: 1fr; }
    nav { display: none; }
}`,
      },
      {
        heading: "Chapter 3 – CSS Animations & Mini Project",
        body: `CSS Variables (Custom Properties):
:root {
    --primary: #1E3A8A;
    --accent: #F97316;
    --bg: #F8FAFC;
}
button { background: var(--primary); }

Transitions:
button { transition: all 0.2s ease; }
button:hover { transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.2); }

Animations:
@keyframes fadeIn {
    from { opacity: 0; transform: translateY(20px); }
    to   { opacity: 1; transform: translateY(0); }
}
.card { animation: fadeIn 0.4s ease forwards; }

Mini Project — Personal Portfolio:
Structure:
1. <header>: logo + nav (flexbox)
2. <section id="hero">: name, title, CTA button
3. <section id="projects">: CSS grid of project cards
4. <section id="skills">: progress bars using CSS
5. <footer>: social links

Skills Bar Animation:
.bar { width: 0; height: 8px; background: var(--primary); transition: width 1s ease; border-radius: 4px; }
.bar.animate { width: 80%; }  /* trigger on scroll with JS IntersectionObserver */`,
      },
    ],
  },

  8: {
    sections: [
      {
        heading: "Chapter 1 – Big O & Arrays",
        body: `Data Structures and Algorithms (DSA) is the backbone of software engineering interviews and competitive programming.

Big O Notation — Time Complexity:
• O(1)      — Constant: array access, hash map lookup
• O(log n)  — Logarithmic: binary search, balanced BST
• O(n)      — Linear: linear search, single loop
• O(n log n)— Linearithmic: merge sort, heap sort
• O(n²)     — Quadratic: bubble sort, nested loops
• O(2ⁿ)    — Exponential: recursive Fibonacci without memo

Space Complexity:
• Auxiliary space: extra space used by algorithm itself
• In-place algorithms: O(1) extra space (like bubble sort)

Array Problems:
• Two Sum: use HashMap to store complement (O(n) time)
• Max Subarray: Kadane's Algorithm
  max_so_far = max_ending_here = arr[0]
  for i in 1..n: max_ending_here = max(arr[i], max_ending_here+arr[i])
• Rotate Array: reverse entire, reverse halves
• Binary Search:
  low=0, high=n-1
  while low<=high: mid=(low+high)//2; if arr[mid]==target return mid
  else if arr[mid]<target: low=mid+1; else high=mid-1`,
      },
      {
        heading: "Chapter 2 – Trees & Graphs",
        body: `Binary Search Tree (BST):
• Left child < Node < Right child
• Insert: O(log n) average, O(n) worst (unbalanced)
• Search: same as insert complexity
• Traversals:
  – Inorder (L → N → R): gives sorted order for BST
  – Preorder (N → L → R): used for tree copy
  – Postorder (L → R → N): used for tree deletion

BFS (Breadth-First Search):
from collections import deque
def bfs(graph, start):
    visited, queue = set(), deque([start])
    while queue:
        node = queue.popleft()
        if node not in visited:
            visited.add(node)
            queue.extend(graph[node])

DFS (Depth-First Search):
def dfs(graph, node, visited=set()):
    visited.add(node)
    for neighbor in graph[node]:
        if neighbor not in visited:
            dfs(graph, neighbor, visited)

Heap / Priority Queue:
• Min-Heap: parent ≤ children; root = minimum element
• Max-Heap: parent ≥ children; root = maximum element
• Python: import heapq; heapq.heappush(h, val); heapq.heappop(h)
• Used in Dijkstra, Task scheduling, Top-K problems`,
      },
      {
        heading: "Chapter 3 – Sorting & Dynamic Programming",
        body: `Sorting Algorithms Summary:
Algorithm    | Time Best | Time Avg | Time Worst | Space | Stable
Bubble Sort  | O(n)      | O(n²)    | O(n²)      | O(1)  | Yes
Merge Sort   | O(n logn) | O(n logn)| O(n logn)  | O(n)  | Yes
Quick Sort   | O(n logn) | O(n logn)| O(n²)      | O(log)| No
Heap Sort    | O(n logn) | O(n logn)| O(n logn)  | O(1)  | No

Merge Sort (Divide & Conquer):
Split array into halves recursively → merge sorted halves

Dynamic Programming — Core Patterns:
1. Fibonacci: dp[i] = dp[i-1] + dp[i-2]; O(n) time O(n) space
2. 0/1 Knapsack:
   dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w-wt[i]])
3. Longest Common Subsequence (LCS):
   if s1[i]==s2[j]: dp[i][j] = dp[i-1][j-1]+1
   else: dp[i][j] = max(dp[i-1][j], dp[i][j-1])
4. Coin Change (min coins): dp[amount] = min(dp[amount-coin]+1) for each coin

Practice Platforms:
• LeetCode, HackerRank, Codeforces, GeeksForGeeks
• Start with Easy → Medium → Hard
• Focus: Array, String, Tree, Graph, DP, Greedy`,
      },
    ],
  },

  9: {
    sections: [
      {
        heading: "Chapter 1 – Calculus Essentials",
        body: `Engineering Mathematics covers Differential Calculus, Integral Calculus, Differential Equations, Linear Algebra, Probability, and Discrete Mathematics.

DIFFERENTIATION — Key Formulas:
• d/dx [xⁿ] = n·xⁿ⁻¹                (Power Rule)
• d/dx [eˣ] = eˣ
• d/dx [ln x] = 1/x
• d/dx [sin x] = cos x
• d/dx [cos x] = -sin x
• d/dx [uv] = u'v + uv'               (Product Rule)
• d/dx [u/v] = (u'v - uv') / v²       (Quotient Rule)
• d/dx [f(g(x))] = f'(g(x))·g'(x)    (Chain Rule)

Applications of Derivatives:
• Maxima/Minima: f'(x) = 0 → critical points; f''(x) < 0 → max, > 0 → min
• Increasing: f'(x) > 0; Decreasing: f'(x) < 0
• L'Hôpital's Rule: lim [f(x)/g(x)] = lim [f'(x)/g'(x)] when 0/0 or ∞/∞

INTEGRATION — Key Formulas:
• ∫xⁿ dx = xⁿ⁺¹/(n+1) + C
• ∫eˣ dx = eˣ + C
• ∫(1/x) dx = ln|x| + C
• ∫sin x dx = -cos x + C
• ∫cos x dx = sin x + C
• Integration by Parts: ∫u dv = uv - ∫v du  (ILATE rule for u)`,
      },
      {
        heading: "Chapter 2 – Matrices & Linear Algebra",
        body: `Matrix Operations:
• Addition: Element-wise (same dimensions required)
• Multiplication: A(m×n) × B(n×p) = C(m×p)
  C[i][j] = Σ A[i][k]·B[k][j] for k=0 to n-1
• Transpose: A^T — rows become columns
• Identity Matrix I: diagonal = 1, others = 0
• Inverse: A·A⁻¹ = I; exists only if det(A) ≠ 0
• det of 2×2: [a b; c d] → ad - bc

Rank & Systems of Equations:
• Gaussian Elimination: row reduce to echelon form
• Consistent system: rank(A) = rank(augmented A)
• Infinite solutions: rank < number of unknowns
• Cramer's Rule: xᵢ = det(Aᵢ)/det(A)

Eigenvalues & Eigenvectors:
• Av = λv  (λ = eigenvalue, v = eigenvector)
• Characteristic equation: det(A - λI) = 0

Probability Rules:
• P(A∪B) = P(A) + P(B) - P(A∩B)
• Conditional: P(A|B) = P(A∩B)/P(B)
• Bayes' Theorem: P(A|B) = P(B|A)·P(A)/P(B)
• Binomial: P(X=k) = C(n,k)·pᵏ·(1-p)ⁿ⁻ᵏ
• Normal Distribution: 68% within 1σ, 95% within 2σ`,
      },
      {
        heading: "Chapter 3 – Discrete Math & Fourier",
        body: `Discrete Mathematics:
Set Theory:
• Union: A∪B, Intersection: A∩B, Complement: A'
• De Morgan's: (A∪B)' = A'∩B'  |  (A∩B)' = A'∪B'

Logic:
• AND (∧), OR (∨), NOT (¬), Implication (→), Biconditional (↔)
• Tautology: always true; Contradiction: always false
• Modus Ponens: p→q, p ∴ q

Combinatorics:
• Permutation: P(n,r) = n!/(n-r)!  — ordered selection
• Combination: C(n,r) = n!/(r!(n-r)!)  — unordered
• Pigeonhole Principle: n+1 pigeons in n holes → at least one has 2

Graph Theory:
• Degree: number of edges at vertex
• Euler Path: visits every edge once (exists if 0 or 2 odd-degree vertices)
• Hamilton Path: visits every vertex once (NP-complete to decide)
• Trees: connected acyclic graph; n vertices → n-1 edges

Fourier Series (for Signals):
• f(x) = a₀/2 + Σ[aₙcos(nπx/L) + bₙsin(nπx/L)]
• aₙ = (1/L)∫f(x)cos(nπx/L)dx
• Used in signal processing, audio compression (MP3), image compression (JPEG)`,
      },
    ],
  },

  10: {
    sections: [
      {
        heading: "Chapter 1 – 8051 Microcontroller Architecture",
        body: `A microcontroller (MCU) is a compact integrated circuit with a processor, memory, and I/O peripherals on a single chip.

8051 Architecture:
• 8-bit CPU working at 12 MHz (1 machine cycle = 12 clock cycles)
• 128 bytes internal RAM + 4KB internal ROM (Flash)
• 4 × 8-bit I/O Ports: P0, P1, P2, P3
• 2 × 16-bit Timers: Timer0, Timer1
• 1 × UART serial port
• 5 interrupt sources: INT0, INT1, Timer0, Timer1, Serial

Key Registers:
• A (Accumulator): main data register for ALU operations
• B Register: used in multiply/divide with A
• PC (Program Counter): address of next instruction
• SP (Stack Pointer): points to top of stack (grows upward from 07H)
• DPTR (Data Pointer): 16-bit register for external memory access
• PSW (Program Status Word): flags CY, AC, OV, P, RS

Memory Map:
• Internal RAM: 00H–7FH (special functions up to 2FH for bit addressing)
• SFR Space: 80H–FFH (P0, P1, TCON, TMOD, SBUF, IE, IP, etc.)
• Internal ROM: 0000H–0FFFH (4KB for program)
• External ROM: expandable to 64KB via add pins

Assembly Instructions:
MOV A, #55H    ; load immediate value 55H into A
MOV P1, A     ; output A to Port 1
SETB P1.0     ; set bit 0 of Port 1 (LED ON)
CLR P1.0      ; clear bit 0 (LED OFF)
DJNZ R0, LOOP ; decrement R0, jump if not zero`,
      },
      {
        heading: "Chapter 2 – Timers, Interrupts & Serial",
        body: `Timers / Counters:
TMOD Register (Timer Mode):
• Mode 0: 13-bit timer
• Mode 1: 16-bit timer (most common)
• Mode 2: 8-bit auto-reload
• Mode 3: split timer mode

Example — 1ms delay using Timer 1, Mode 1 (12MHz crystal):
MOV TMOD, #10H  ; Timer1, Mode1
MOV TH1, #0FCH ; Load for 1ms delay
MOV TL1, #18H
SETB TR1       ; Start timer
HERE: JNB TF1, HERE ; Wait for overflow
CLR TF1        ; Clear flag
CLR TR1        ; Stop timer

Interrupt System:
• IE (Interrupt Enable) register: EA = master enable, ET0, ET1, EX0, EX1, ES
• IP (Interrupt Priority) register: sets high/low priority
• ISR Vector Addresses: INT0=0003H, Timer0=000BH, INT1=0013H, Timer1=001BH

Serial Communication:
• SCON: SM0, SM1 (mode bits), REN (receive enable), TI (transmit flag), RI (receive flag)
• Mode 1: 8-bit UART with variable baud rate
• Baud = Crystal/(384 × (256-TH1)) for Mode 1
• 9600 baud at 11.0592 MHz: TH1 = FDH

LCD Interfacing (16×2):
• RS=0: command mode; RS=1: data mode
• EN: enable pulse to latch data
• Commands: 0x38 (2-line, 5×7), 0x0C (display ON), 0x01 (clear), 0x80 (line 1 pos)`,
      },
      {
        heading: "Chapter 3 – Arduino & Embedded C",
        body: `Arduino Platform:
• Based on ATmega328P (same family as 8051 but AVR architecture)
• 14 digital I/O pins, 6 analog input pins (10-bit ADC)
• Clock: 16 MHz, Flash: 32KB, RAM: 2KB

Basic Arduino program structure:
void setup() {
    pinMode(13, OUTPUT);       // Set pin 13 as output (built-in LED)
    Serial.begin(9600);        // Initialize serial at 9600 baud
}
void loop() {
    digitalWrite(13, HIGH);    // LED ON
    delay(1000);               // Wait 1 second
    digitalWrite(13, LOW);     // LED OFF
    delay(1000);
}

Reading Sensors:
int val = analogRead(A0);         // 0 to 1023 (10-bit)
float voltage = val * (5.0/1023); // Convert to voltage
float temp = (voltage - 0.5) * 100; // LM35 formula: 10mV/°C offset 500mV

PWM Output (Pulse Width Modulation):
analogWrite(9, 128);  // 50% duty cycle (0=off, 255=full on)
// Used for LED dimming, motor speed control

Interrupts on Arduino:
attachInterrupt(digitalPinToInterrupt(2), myISR, FALLING);
void myISR() { /* runs when pin 2 goes LOW */ }

Common Sensors:
• DHT11: temperature + humidity (1-wire protocol)
• HC-SR04: ultrasonic distance (trigger + echo pins)
• MPU6050: 6-axis IMU via I2C (SDA/SCL)
• IR Sensor: obstacle detection for robots`,
      },
    ],
  },

  11: {
    sections: [
      {
        heading: "Chapter 1 – IoT Architecture & Protocols",
        body: `Internet of Things (IoT) refers to the network of physical objects embedded with sensors, software, and connectivity to exchange data.

IoT Architecture Layers:
1. Perception Layer (Sensor Layer)
   • Physical sensors: temperature, humidity, motion, light, pressure
   • Actuators: relays, motors, LEDs, buzzers, solenoid valves
   • Edge devices: Arduino, Raspberry Pi, NodeMCU, STM32

2. Network Layer (Connectivity)
   • WiFi (802.11): high bandwidth, short range, home/office use
   • Bluetooth/BLE: low power, short range, wearables
   • LoRaWAN: long range (15km), low power, agriculture IoT
   • Zigbee: mesh network, smart home devices
   • NB-IoT / LTE-M: cellular IoT for remote monitoring
   • MQTT: lightweight publish/subscribe messaging protocol (port 1883)
   • HTTP/REST: standard web APIs for cloud communication
   • CoAP: constrained application protocol for low-power devices

3. Application Layer
   • Cloud platforms: AWS IoT, Google Cloud IoT, Azure IoT Hub
   • Dashboards: ThingSpeak, Node-RED, Grafana, Blynk
   • Data analytics, ML inference, alerts

MQTT Protocol:
• Broker: message router (e.g., Mosquitto, HiveMQ)
• Publisher: device that sends data to a topic
• Subscriber: client that receives messages from a topic
• Topics: hierarchical strings like "home/living/temperature"
• QoS Levels: 0 (fire and forget), 1 (at least once), 2 (exactly once)`,
      },
      {
        heading: "Chapter 2 – NodeMCU & ESP8266 Programming",
        body: `NodeMCU (ESP8266):
• WiFi-enabled microcontroller module
• 80 MHz processor, 4MB Flash, 80KB RAM
• Programmable via Arduino IDE or MicroPython
• Pins: D0–D8, A0 (10-bit ADC), 3.3V logic

Connecting to WiFi:
#include <ESP8266WiFi.h>
const char* ssid = "YourWiFi";
const char* password = "YourPassword";

void setup() {
    WiFi.begin(ssid, password);
    while (WiFi.status() != WL_CONNECTED) { delay(500); }
    Serial.println("Connected! IP: " + WiFi.localIP().toString());
}

Sending Data via HTTP POST to ThingSpeak:
#include <ESP8266HTTPClient.h>
String url = "http://api.thingspeak.com/update?api_key=YOUR_KEY&field1=" + String(temperature);
http.begin(url);
int httpCode = http.GET();

MQTT with ESP8266:
#include <PubSubClient.h>
WiFiClient espClient;
PubSubClient client(espClient);
client.setServer("broker.hivemq.com", 1883);
client.connect("ESP8266Client");
client.publish("home/temp", String(temp).c_str());

MicroPython on ESP8266:
import network, urequests
wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect('SSID', 'PASSWORD')
response = urequests.get('http://api.example.com/data')`,
      },
      {
        heading: "Chapter 3 – Cloud Platforms & Mini Projects",
        body: `ThingSpeak Integration:
• Free IoT analytics platform by MathWorks
• Channels contain up to 8 fields
• Visualize with built-in MATLAB charts
• Trigger alerts via ThingHTTP and React plugins

Node-RED (Visual Programming):
• Browser-based flow editor at http://localhost:1880
• Drag-and-drop nodes: MQTT in → Function → Dashboard gauge
• Inject node for simulating data, Debug node for testing
• Dashboard nodes: gauge, chart, button, text, slider

AWS IoT Core:
• Things: represent physical devices
• Certificates: X.509 for secure authentication
• Topics and Rules: forward data to S3, DynamoDB, Lambda
• Shadow documents: virtual state representation of device

Mini Project 1 — Smart Weather Station:
• NodeMCU + DHT22 (temperature/humidity) + BMP280 (pressure)
• Send data via MQTT to Node-RED
• Display on web dashboard with real-time charts
• Alert via email if temperature > 40°C

Mini Project 2 — Smart Home Controller:
• Raspberry Pi as hub + NodeMCU nodes in each room
• Control: lights (relay), fan (PWM), door lock (servo)
• Mobile app: Blynk or custom web app
• Voice control integration via IFTTT + Google Assistant

Mini Project 3 — Asset Tracking:
• GPS module (NEO-6M) + GSM module (SIM800L)
• Send GPS coordinates via SMS / MQTT
• Plot on Google Maps using JavaScript API`,
      },
    ],
  },

  12: {
    sections: [
      {
        heading: "Chapter 1 – Startup Fundamentals & Ideation",
        body: `Entrepreneurship is the process of creating a new business venture to solve a problem and create value.

What is a Startup?
• A startup is a company designed to grow fast under conditions of extreme uncertainty
• Key difference from a small business: startups pursue exponential growth
• Goal: find a repeatable, scalable business model

Lean Startup Methodology (Eric Ries):
1. Build → Measure → Learn cycle (BML Loop)
2. Validated learning: use real data, not assumptions
3. MVP (Minimum Viable Product): smallest experiment to test your hypothesis
4. Pivot vs Persevere: change direction or continue based on data

Problem Discovery:
• Start with a problem, NOT a solution
• Customer Discovery Interview questions:
  – "Tell me about the last time you faced this problem"
  – "How are you solving this today?"
  – "What would happen if this problem wasn't solved?"
• Mom Test: ask questions that even your mom can't lie about

Types of Innovation:
• Incremental: improve existing solutions (Uber → better taxi)
• Disruptive: create new markets (Airbnb → spare rooms became hotels)
• Radical: entirely new technology (SpaceX → reusable rockets)

Design Thinking Framework:
Empathize → Define → Ideate → Prototype → Test`,
      },
      {
        heading: "Chapter 2 – Business Models & MVP",
        body: `Lean Canvas (Alex Osterwalder adaptation):
Box 1: Problem — Top 3 problems your customer faces
Box 2: Customer Segments — Early adopters first, mass market later
Box 3: Unique Value Proposition — "We help [X] achieve [Y] by [Z]"
Box 4: Solution — Top 3 features addressing the problem
Box 5: Revenue Streams — How you make money
Box 6: Cost Structure — Fixed + Variable costs
Box 7: Key Metrics — 1 number that defines success (OMTM)
Box 8: Unfair Advantage — Something competitors can't easily copy
Box 9: Channels — How you reach customers

Revenue Models:
• SaaS (Software as a Service): monthly/annual subscription (Notion, Slack)
• Marketplace: takes % of transaction (Swiggy, Airbnb)
• Freemium: free base + paid features (Spotify, LinkedIn)
• Advertising: free product, sell attention (Google, Facebook)
• E-commerce: direct product sales (Amazon)
• Licensing: charge for using IP/software
• Hardware: sell physical product (Apple device)

MVP Types:
• Landing page MVP: describe product, measure sign-ups
• Wizard of Oz: manually do what software will automate
• Concierge MVP: serve 1 customer end-to-end manually
• Prototype: low/high fidelity mockup for user testing
• The "Fake Door": ad + waitlist to measure demand before building`,
      },
      {
        heading: "Chapter 3 – Funding, VC & Pitch Deck",
        body: `Startup Funding Stages:
Stage       | Amount     | Investors          | Purpose
Bootstrap   | ₹0          | Founders           | Build MVP, validate
Pre-Seed    | ₹10L–50L   | Angels, Family     | Product development
Seed        | ₹50L–5Cr   | Angel/Seed VCs     | Go to market
Series A    | ₹5Cr–50Cr  | VCs                | Scale operations
Series B    | ₹50Cr–500Cr| VCs, Growth Equity | Rapid expansion
Series C+   | >₹500Cr    | PE, Late-stage VCs | Global expansion
IPO         | Public      | Public markets     | Liquidity event

Key Metrics VCs Look For:
• MRR (Monthly Recurring Revenue): monthly subscription income
• ARR (Annual Recurring Revenue): MRR × 12
• CAC (Customer Acquisition Cost): total marketing spend / new customers
• LTV (Lifetime Value): avg revenue per customer × retention period
• Churn Rate: % of customers lost per month (aim < 5%)
• NPS (Net Promoter Score): customer happiness (-100 to 100)

Pitch Deck Structure (10–12 slides):
1. Title slide: company name, tagline, founder(s) name
2. Problem: the pain point with data/story
3. Solution: your product/service
4. Market Size: TAM, SAM, SOM
5. Business Model: how you make money
6. Traction: current revenue, users, growth rate
7. Team: why you are the right team
8. Competition: differentiation / unfair advantage
9. Financials: projections (3-year P&L)
10. Use of Funds: how you'll spend the raised money
11. Ask: how much you're raising and at what valuation

Top Indian Startup Ecosystems:
Bangalore (Tech), Mumbai (FinTech), Delhi (EdTech), Hyderabad (Biotech)
Notable: Flipkart, Ola, Paytm, Zepto, CRED, Razorpay, PhonePe`,
      },
    ],
  },
};
