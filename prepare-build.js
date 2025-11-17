#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('\n🔧 Preparing build environment...\n');

const ROOT = __dirname;
const SRC = path.join(ROOT, 'src');

// Ensure src exists
if (!fs.existsSync(SRC)) {
  fs.mkdirSync(SRC, { recursive: true });
  console.log('✓ Created src/ directory');
}

// Files and folders to copy
const toCopy = [
  { from: 'App.tsx', to: 'App.tsx', type: 'file' },
  { from: 'components', to: 'components', type: 'dir' },
  { from: 'styles', to: 'styles', type: 'dir' },
];

function copyRecursive(src, dest) {
  const stat = fs.statSync(src);
  
  if (stat.isDirectory()) {
    // Create directory if doesn't exist
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    
    // Copy all contents
    const entries = fs.readdirSync(src);
    for (const entry of entries) {
      copyRecursive(
        path.join(src, entry),
        path.join(dest, entry)
      );
    }
  } else {
    // Copy file
    const destDir = path.dirname(dest);
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }
    fs.copyFileSync(src, dest);
  }
}

// Copy each item
for (const item of toCopy) {
  const srcPath = path.join(ROOT, item.from);
  const destPath = path.join(SRC, item.to);
  
  if (!fs.existsSync(srcPath)) {
    console.log(`⚠️  Warning: ${item.from} not found, skipping...`);
    continue;
  }
  
  try {
    copyRecursive(srcPath, destPath);
    console.log(`✓ Copied ${item.from} → src/${item.to}`);
  } catch (err) {
    console.error(`❌ Error copying ${item.from}:`, err.message);
    process.exit(1);
  }
}

// Verify main.tsx exists
const mainTsx = path.join(SRC, 'main.tsx');
if (!fs.existsSync(mainTsx)) {
  console.error('\n❌ Error: src/main.tsx is missing!');
  console.error('This file is required as the entry point.');
  process.exit(1);
}

console.log('\n✅ Build environment ready!\n');
