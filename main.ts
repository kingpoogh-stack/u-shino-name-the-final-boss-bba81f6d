import * as fs from 'node:fs';
import * as path from 'node:path';

const outputDir = '/output';
const outputPath = path.join(outputDir, 'entry.txt');
const bossName = 'The Hollow Choir';

if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

fs.writeFileSync(outputPath, bossName, 'utf-8');
console.log(bossName);
