# Variable → Value → Console Output IQ

## Breakdown Table

| Layer | Variable (`let a`) | Value (`= 10`) | Console Output (`console.log()`) |
|---|---|---|---|
| **What it is** | A named memory container | The data stored in the container | The mechanism that displays data to the terminal |
| **Role** | Declaration & naming | Assignment & typing | Output & visualization |
| **Syntax role** | LHS of `=` | RHS of `=` | Function call wrapping an expression |
| **Persistence** | Lives until scope ends | Replaced on reassignment | Momentary — fires and forgets |
| **Analogy** | A labelled box | The item inside the box | Showing the item on a screen |

---

## Example Walkthrough

We use the exact code from `Basics.js`:

```js
let a = 10;
console.log(a);
console.log("Hello World");
```

### Step 1 — Variable Declaration & Initialization

| Segment | What happens |
|---|---|
| `let a` | Reserve a memory slot named `a` (initial value: `undefined`) |
| `= 10` | Write the number `10` into that slot |
| Result | Variable `a` now holds value `10` |

**Memory state after Step 1:**
```
┌─────────┐
│  a: 10  │
└─────────┘
```

### Step 2 — Console Output (Variable Reference)

```js
console.log(a);
```

| Segment | What happens |
|---|---|
| `a` | JavaScript evaluates `a` → resolves to value `10` |
| `console.log(10)` | The resolved value `10` is passed to the `log` method |
| Terminal | Prints `10` |

**Data flow:**
```
  ┌─── a ───┐       ┌── console.log() ──┐       ┌── Terminal ──┐
  │ value 10 │──────▶│ receives 10      │──────▶│ prints "10"  │
  └──────────┘       └──────────────────┘       └──────────────┘
```

### Step 3 — Console Output (String Literal)

```js
console.log("Hello World");
```

| Segment | What happens |
|---|---|
| `"Hello World"` | A **string literal** — value is written directly, no variable lookup needed |
| `console.log("Hello World")` | Passed straight to `log` |
| Terminal | Prints `Hello World` |

**Key difference from Step 2:** No variable indirection — the value is embedded in the source code itself.

---

## Pipeline Diagram

```
┌──────────────────────────────────────────────────────────────────────────┐
│                        JAVASCRIPT EXECUTION PIPELINE                     │
│                                                                          │
│  SOURCE CODE              PARSING & COMPILATION          RUNTIME         │
│  ───────────              ──────────────────────         ──────────      │
│                                                                          │
│  let a = 10;      ──▶  ┌──────────────────┐   ──▶  Memory: { a: 10 }    │
│                        │ Tokenize          │                            │
│  console.log(a);  ──▶  │ → let, a, =, 10   │   ──▶  Read a → 10        │
│                        │ → console, .log   │                            │
│  console.log(     ──▶  │   , (, a, )       │   ──▶  "10" → stdout      │
│   "Hello World");      │ Parse → AST       │                            │
│                        │ → Bytecode (V8)   │   ──▶  "Hello World"       │
│                        └──────────────────┘         → stdout            │
│                                                                          │
└──────────────────────────────────────────────────────────────────────────┘
```

**Three stages at a glance:**

| Stage | Input | Output |
|---|---|---|
| **Source** | Text file (`.js`) | Token stream |
| **Compile** | Token stream | AST → Bytecode |
| **Run** | Bytecode + Memory | Printed output |

---

## TL;DR

| Concept | Summary |
|---|---|
| **Variable** | A named slot in memory that holds a value (`let a`) |
| **Value** | The actual data (`10`, `"Hello World"`) — can come from a literal or a variable reference |
| **Console Output** | The bridge between memory and the user — `console.log()` evaluates an expression then prints it to the terminal |
| **Key insight** | `console.log(a)` prints `10`, not `"a"` — the variable name is resolved to its value before output |
