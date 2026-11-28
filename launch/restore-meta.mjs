// يوم التدشين: يستعيد بيانات المعاينة الأصلية (العنوان، الوصف، الأيقونة، Open Graph، Twitter) في كل صفحات HTML.
// يُشغَّل من GitHub Actions (.github/workflows/launch-meta.yml). لا يفعل شيئًا قبل موعد الإطلاق المكتوب في assets/js/ribbon.js.
// الاستخدام: node launch/restore-meta.mjs [--force]
import fs from 'fs';
import path from 'path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1')), '..');
const ribbon = fs.readFileSync(path.join(root, 'assets/js/ribbon.js'), 'utf8');
const LAUNCH = Date.parse(ribbon.match(/var LAUNCH = "([^"]+)"/)[1]);
if (Date.now() < LAUNCH && !process.argv.includes('--force')) {
  console.log('Not launch time yet:', new Date(LAUNCH).toISOString());
  process.exit(0);
}
const meta = JSON.parse(fs.readFileSync(path.join(root, 'launch/meta.json'), 'utf8'));
const BLOCK = /[ \t]*<!--launch:meta-->[\s\S]*?<!--\/launch:meta-->\r?\n?/;
let changed = 0;
for (const [key, original] of Object.entries(meta)) {
  const file = path.join(root, key);
  if (!fs.existsSync(file)) continue;
  const html = fs.readFileSync(file, 'utf8');
  if (!BLOCK.test(html)) continue;
  fs.writeFileSync(file, html.replace(BLOCK, () => original));
  changed++;
}
console.log('Restored pages:', changed);
