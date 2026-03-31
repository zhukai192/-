/**
 * 嵌套 H5 / 本地 webpack 代理场景：将 localhost 等本地地址替换为 dev2，便于发给后端联调。
 *
 * 用法：把原始 cURL 或含 localhost 的文本放进同目录 input.txt，运行 npm start 或 node index.js，
 * 结果写入 output.txt。
 */

const fs = require('fs');
const path = require('path');

const INPUT_FILE = path.join(__dirname, 'input.txt');
const OUTPUT_FILE = path.join(__dirname, 'output.txt');

const DEV2_BASE = 'https://dev2.123pan.com:8443';

const REPLACEMENTS = [
  ['https://localhost:3001', DEV2_BASE],
  ['http://localhost:3001', DEV2_BASE],
  ['https://127.0.0.1:3001', DEV2_BASE],
  ['http://127.0.0.1:3001', DEV2_BASE],
  ['https://localhost:3000', DEV2_BASE],
  ['http://localhost:3000', DEV2_BASE],
];

function transform(input) {
  let s = String(input).trim();
  for (const [from, to] of REPLACEMENTS) {
    s = s.split(from).join(to);
  }
  return s;
}

function main() {
  if (!fs.existsSync(INPUT_FILE)) {
    console.error(`未找到输入文件：${INPUT_FILE}\n请先创建 input.txt 并写入原始 cURL 或 URL。`);
    process.exit(1);
  }

  const raw = fs.readFileSync(INPUT_FILE, 'utf8').trim();
  if (!raw) {
    console.error(`input.txt 为空：${INPUT_FILE}`);
    process.exit(1);
  }

  const out = transform(raw);
  fs.writeFileSync(OUTPUT_FILE, out, 'utf8');

  console.log(`已读取：${INPUT_FILE}`);
  console.log(`已写入：${OUTPUT_FILE}`);
  console.log('\n—— 转换结果预览 ——\n');
  console.log(out);
  console.log('\n—— 结束 ——');
}

try {
  main();
} catch (e) {
  console.error(e);
  process.exit(1);
}
