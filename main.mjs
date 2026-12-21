// Bulk IBAN checksum validator (ISO 13616 mod-97), pure Node, no deps.
// Reads one candidate IBAN per line, writes "<CC> VALID|INVALID" per line
// ("XX INVALID" when fewer than two leading ASCII letters).
// Modes: /input/*.in -> /output/*.out | CLI `node main.mjs in [out]` |
// stdin -> stdout when no input files and no args.
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Reusable scratch for the cleaned (space-stripped, uppercased) codes.
const codes = new Uint8Array(64);

function verdict(line) {
  let n = 0; // cleaned length (may exceed scratch; only first 64 stored)
  let bad = false; // format violation past the country code (see below)
  for (let i = 0; i < line.length; i++) {
    let c = line.charCodeAt(i);
    if (c === 32 || c === 13) continue; // strip spaces (and CR)
    if (c >= 97 && c <= 122) c -= 32; // uppercase
    if (n < 64) codes[n] = c;
    // Fuse the ^[A-Z]{2}\d{2}[A-Z0-9]+$ format check into this pass
    // (positions 0-1 are checked below, preserving "XX" precedence),
    // so the cleaned codes are not walked a second time for it.
    if (n === 2 || n === 3) {
      if (c < 48 || c > 57) bad = true; // check digits must be digits
    } else if (n >= 4 && !((c >= 48 && c <= 57) || (c >= 65 && c <= 90))) {
      bad = true; // BBAN must be alphanumeric
    }
    n++;
  }
  const a = n > 0 ? codes[0] : 0;
  const b = n > 1 ? codes[1] : 0;
  if (a < 65 || a > 90 || b < 65 || b > 90) return "XX INVALID";
  const cc = String.fromCharCode(a, b);
  if (bad || n < 15 || n > 34) return cc + " INVALID";
  // Mod-97 over the rearranged string (first 4 chars moved to the end),
  // letters expanded to two digits (A=10..Z=35), folded incrementally:
  // digit -> rem*10+d, letter -> rem*100+v. No BigInt, no big strings.
  let rem = 0;
  for (let k = 0; k < n; k++) {
    const c = codes[k + 4 < n ? k + 4 : k + 4 - n];
    rem = c <= 57 ? (rem * 10 + (c - 48)) % 97 : (rem * 100 + (c - 55)) % 97;
  }
  return cc + (rem === 1 ? " VALID" : " INVALID");
}

function processText(text) {
  // Tolerate a UTF-8 BOM (common in exported .txt/.csv candidate lists);
  // without this the first line would always report "XX INVALID".
  if (text.charCodeAt(0) === 0xfeff) text = text.slice(1);
  if (text.length === 0) return "";
  const lines = text.split("\n");
  // A trailing newline does not create an extra candidate.
  if (lines[lines.length - 1] === "") lines.pop();
  const out = new Array(lines.length);
  for (let i = 0; i < lines.length; i++) out[i] = verdict(lines[i]);
  return out.length ? out.join("\n") + "\n" : "";
}

const args = process.argv.slice(2);
if (args.length >= 1) {
  const result = processText(readFileSync(args[0], "utf8"));
  if (args.length >= 2) writeFileSync(args[1], result);
  else process.stdout.write(result);
} else {
  let inputs = [];
  if (existsSync("/input")) {
    inputs = readdirSync("/input").filter((f) => f.endsWith(".in")).sort();
  }
  if (inputs.length > 0) {
    mkdirSync("/output", { recursive: true });
    for (const f of inputs) {
      const result = processText(readFileSync(join("/input", f), "utf8"));
      writeFileSync(join("/output", f.slice(0, -3) + ".out"), result);
    }
  } else {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => { data += chunk; });
    process.stdin.on("end", () => process.stdout.write(processText(data)));
  }
}
