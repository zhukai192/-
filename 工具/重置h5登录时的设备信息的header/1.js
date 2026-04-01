const fs = require("fs");
const path = require("path");

const inputPath = path.join(__dirname, ".", "input.txt");
const outputPath = path.join(__dirname, ".", "outpit.txt");

const raw = fs.readFileSync(inputPath, "utf8");

/** `header:{Content-Type: a, Authorization: b, app-version: 1, ...}` */
function parseBraceHeaderLine(inner) {
  const headers = {};
  let i = 0;
  const keyRe = /^([A-Za-z][A-Za-z0-9-]*):\s*/;
  const innerTrim = inner.trim();
  while (i < innerTrim.length) {
    const sub = innerTrim.slice(i);
    const km = sub.match(keyRe);
    if (!km) break;
    i += km[0].length;
    const rest = innerTrim.slice(i);
    const vm = rest.match(/^([\s\S]*?)(?=,\s*[A-Za-z][A-Za-z0-9-]*:\s*|$)/);
    if (!vm) break;
    headers[km[1]] = vm[1].trim();
    i += vm[1].length;
    const comma = innerTrim.slice(i).match(/^,\s*/);
    if (comma) i += comma[0].length;
  }
  return headers;
}

function extractFromLogFormat(text) {
  const line = text.split(/\r?\n/).find((l) => /^header:\s*\{/i.test(l.trim()));
  if (!line) return null;
  const trimmed = line.trim();
  const open = trimmed.toLowerCase().indexOf("header:");
  if (open === -1) return null;
  const after = trimmed.slice(open + "header:".length).trimStart();
  if (!after.startsWith("{") || !after.endsWith("}")) return null;
  const inner = after.slice(1, -1);
  return parseBraceHeaderLine(inner);
}

function extractFromCurl(text) {
  const oneLine = text.replace(/\\\r?\n/g, " ");
  const headers = {};
  const hRe = /-H\s+'([^']+)'/g;
  let m;
  while ((m = hRe.exec(oneLine)) !== null) {
    const pair = m[1];
    const colon = pair.indexOf(":");
    if (colon === -1) continue;
    headers[pair.slice(0, colon).trim()] = pair.slice(colon + 1).trim();
  }
  return headers;
}

/** 仅导出这些设备/客户端相关 header（顺序固定） */
const DEVICE_HEADER_KEYS = [
  "app-version",
  "platform",
  "devicename",
  "devicemodel",
  "devicetype",
  "osversion",
  "x-channel",
  "x-app-version",
  "LoginUuid",
];

function pickDeviceHeaders(all) {
  const byLower = {};
  for (const [k, v] of Object.entries(all)) {
    byLower[k.toLowerCase()] = v;
  }
  const out = {};
  for (const canon of DEVICE_HEADER_KEYS) {
    const v = byLower[canon.toLowerCase()];
    if (v !== undefined) out[canon] = v;
  }
  return out;
}

function jsIdentifierKey(key) {
  return /^[A-Za-z_$][\w$]*$/.test(key) ? key : `'${key.replace(/'/g, "\\'")}'`;
}

function jsSingleQuotedString(s) {
  return `'${String(s).replace(/\\/g, "\\\\").replace(/'/g, "\\'")}'`;
}

function formatModuleExport(obj) {
  const present = DEVICE_HEADER_KEYS.filter((k) => obj[k] !== undefined);
  const lines = present.map((k, i) => {
    const comma = i < present.length - 1 ? "," : "";
    return `  ${jsIdentifierKey(k)}: ${jsSingleQuotedString(obj[k])}${comma}`;
  });
  return `{\n${lines.join("\n")}\n}`;
}

const fromLog = extractFromLogFormat(raw);
const headers =
  fromLog && Object.keys(fromLog).length > 0 ? fromLog : extractFromCurl(raw);

const picked = pickDeviceHeaders(headers);

const sourceNote =
  fromLog && Object.keys(fromLog).length > 0
    ? "../input.txt header:{...} line"
    : "../input.txt curl -H flags";

const body = `// Auto-generated from ${sourceNote} (device headers only)\nmodule.exports = ${formatModuleExport(picked)};\n`;

fs.writeFileSync(outputPath, body, "utf8");
console.log(
  `Wrote ${Object.keys(picked).length} device headers -> ${outputPath}`
);
