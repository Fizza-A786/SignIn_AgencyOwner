import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const srcDir = path.resolve(__dirname, '../assets');
const destDir = path.resolve(__dirname, 'src/assets');

const files = ['logo.png', 'leftSide.png'];

// Create destination directory if it doesn't exist
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

let copiedCount = 0;
let missingCount = 0;

for (const file of files) {
  const srcPath = path.join(srcDir, file);
  const destPath = path.join(destDir, file);

  if (fs.existsSync(srcPath)) {
    fs.copyFileSync(srcPath, destPath);
    console.log(`Successfully copied ${file} from ${srcPath} to ${destPath}`);
    copiedCount++;
  } else if (fs.existsSync(destPath)) {
    console.log(`Source ${file} not found, but destination already has it.`);
  } else {
    console.error(`Error: ${file} not found in source (${srcPath}) or destination (${destPath})`);
    missingCount++;
  }
}

if (missingCount > 0) {
  console.error('Build assets check failed.');
  process.exit(1);
} else {
  console.log('Build assets check passed.');
}
