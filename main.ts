// One-Shot TypeScript Prompt Formula
// Emits a reusable, paste-ready prompt a developer hands an AI coding agent
// to ship a clean, zero-bug TypeScript app in a single pass.
// Run: node main.ts  ->  writes /output/entry.txt (gate: 1-1000 UTF-8 chars)

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA = `Build {{APP_NAME}}: {{FEATURE}} in TypeScript on {{STACK}}. You are a senior staff engineer shipping in one pass — no placeholders, no TODOs, no stubs. Ambiguous requirement? Pick the safest reading, note it, keep building.

Rules: strict mode on. No \`any\`, no \`as\` casts, no \`// @ts-ignore\`, no \`!\` without a justifying comment. Type every function signature. Every failure returns a typed Result or throws a named error — never swallow one, never an empty catch, never an unhandled rejection. Validate all external input at the boundary. No new dependency without naming why. {{CONSTRAINTS}}

Tests first: a failing test per behaviour, then the code. Cover happy path, edge cases, every error branch. Then \`npm run typecheck\`, \`npm test\`, \`npm run build\`, \`npm run lint\` — all four green, zero warnings.

To ship, paste the proof: failing-then-passing test, all four commands green, one-line summary of the change. A red gate means fix it and re-run everything — never ship around it.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", FORMULA, "utf8");
console.log(`Wrote /output/entry.txt (${FORMULA.length} chars)`);
