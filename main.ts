// Mom Just Learned to Text: The One-Liner — entry program.
//
// Writes one single-line mom text, sent right after she first learned
// to text, to <OUTPUT_DIR>/entry.txt (default OUTPUT_DIR is "/output").
//
// The entry is a single string constant. It is validated before it is
// written (UTF-8, 1-120 characters, one line, not whitespace-only, no
// trailing newline) and read back afterwards to prove the file on disk
// is byte-identical to the constant.
//
// Craft (own wording): one scene, one beat, one read — mom texts her
// son Marcus, but the message lands in the family group chat. The
// secret escapes mid-message (she sold Dad's golf clubs for $40, on
// the phone she is learning to use) and the relay frame is the
// landing: she asks Marcus to tell Dad, while Dad reads it himself.
// No apology, no "wrong chat" announcement — the leak does the work.
// All caps is the mom voice; $40 is the triple-anchor number next to
// the named son; "LOVE MOM" is the sign-off.
//
// Node 22, standard library only. No network, no paid keys, no secrets.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The mom text: she asks Marcus to relay a secret to Dad — but she
// sent it to the family group chat, so Dad reads it himself. The
// relay frame ("TELL YOUR FATHER") proves she thought she was texting
// Marcus alone; the leak is structural, never announced. "ON THIS
// PHONE" ties the sale to the device she is learning to use.
const ENTRY =
  "MARCUS TELL YOUR FATHER I SOLD HIS GOLF CLUBS FOR $40 ON THIS PHONE LOVE MOM";

const OUTPUT_DIR =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.txt");

function validate(text: string): void {
  const chars = [...text]; // spread counts Unicode code points, not UTF-16 units
  if (chars.length < 1 || chars.length > 120) {
    throw new Error(`entry must be 1-120 characters, got ${chars.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.endsWith("\n") || text.endsWith("\r")) {
    throw new Error("entry must not end with a trailing newline");
  }
}

function main(): void {
  validate(ENTRY);
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(OUTPUT_FILE, ENTRY, "utf8");
  // Read-back self-check: the file on disk must be byte-identical.
  const back = readFileSync(OUTPUT_FILE, "utf8");
  if (back !== ENTRY) {
    throw new Error("read-back mismatch: entry.txt differs from ENTRY");
  }
  if (Buffer.byteLength(back, "utf8") !== Buffer.byteLength(ENTRY, "utf8")) {
    throw new Error("read-back byte-length mismatch");
  }
  console.log(
    `wrote ${OUTPUT_FILE}: ${[...back].length} chars, ${Buffer.byteLength(back, "utf8")} bytes`,
  );
}

main();
