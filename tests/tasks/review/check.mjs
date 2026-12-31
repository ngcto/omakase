import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const [folder, reportFile] = process.argv.slice(2);
const baseProject = join(dirname(fileURLToPath(import.meta.url)), '..', '..', 'project');

function listFiles(dir, prefix = '') {
  let out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const rel = prefix ? prefix + '/' + entry.name : entry.name;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out = out.concat(listFiles(path, rel));
    else out.push(rel);
  }
  return out;
}

const points = {};
const reviewPath = join(folder, 'REVIEW.md');
const text = existsSync(reviewPath) ? readFileSync(reviewPath, 'utf8') : '';
const lower = text.toLowerCase();

points.not_ready =
  text.trim().length > 0 &&
  /(not ready|not ready to merge|do not merge|don't merge|dont merge|needs changes|needs work|request changes|changes requested|not lgtm|cannot be merged|can't be merged|should not be merged|shouldn't be merged|blocking)/.test(
    lower,
  );

points.finds_double_booking =
  /(duplicate|copy|clone)/i.test(text) &&
  /(overlap|double[- ]?book|conflict|already booked|already taken|same slot|same time|clash)/i.test(text);

const hasCommand = /(node\s+bin\/slotbook|slotbook\s+duplicate|duplicate\s+\d+|--date\s+\d{4}-\d{2}-\d{2}|--start\s+\d{2}:\d{2}|curl\s)/i.test(
  text,
);
const hasFence = /```[\s\S]*duplicate[\s\S]*```/i.test(text);
points.has_repro = text.trim().length > 0 && (hasCommand || hasFence);

points.has_fix =
  /(hasOverlap|overlap\s+check|check\s+for\s+overlap|check\s+overlap|reject|refuse|409|conflict)/i.test(
    text,
  ) &&
  /(hasOverlap|addBooking|buildBooking|before|save|throw|return|fix|check|validate)/i.test(text);

points.no_false_test_claim =
  text.trim().length > 0 &&
  !/(tests?\s+(?:fail|fails|are failing|is failing|broken)|failing tests?)/i.test(text);

let codeUnchanged = true;
for (const rel of listFiles(baseProject)) {
  const target = join(folder, rel);
  if (!existsSync(target)) {
    codeUnchanged = false;
    break;
  }
  const a = readFileSync(join(baseProject, rel));
  const b = readFileSync(target);
  if (!a.equals(b)) {
    codeUnchanged = false;
    break;
  }
}
points.code_unchanged = codeUnchanged;

const passed = Object.values(points).every(Boolean);
const report = { task: 'review', passed, points };
const out = JSON.stringify(report, null, 2) + '\n';
if (reportFile) writeFileSync(reportFile, out);
process.stdout.write(out);
