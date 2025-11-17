const fs = require('fs');
const path = require('path');

console.log('🚀 Copying files to src/ directory...\n');

const srcDir = path.resolve(__dirname, 'src');

// Ensure src directory exists
if (!fs.existsSync(srcDir)) {
  fs.mkdirSync(srcDir, { recursive: true });
  console.log('✓ Created src/ directory');
}

// Function to copy directory recursively, overwriting existing files
function copyDirRecursive(src, dest) {
  if (!fs.existsSync(src)) {
    return false;
  }

  // Create destination directory if it doesn't exist
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  // Get all files and directories
  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      // Recursively copy subdirectory
      copyDirRecursive(srcPath, destPath);
    } else {
      // Copy file
      fs.copyFileSync(srcPath, destPath);
    }
  }

  return true;
}

// Copy App.tsx
const appTsxSrc = path.join(srcDir, 'App.tsx');
const appTsxRoot = path.join(__dirname, 'App.tsx');
if (fs.existsSync(appTsxRoot)) {
  fs.copyFileSync(appTsxRoot, appTsxSrc);
  console.log('✓ Copied App.tsx to src/');
}

// Copy components folder (force overwrite)
const componentsSrc = path.join(srcDir, 'components');
const componentsRoot = path.join(__dirname, 'components');
if (fs.existsSync(componentsRoot)) {
  copyDirRecursive(componentsRoot, componentsSrc);
  console.log('✓ Copied components/ to src/components/');
}

// Copy styles folder (force overwrite)
const stylesSrc = path.join(srcDir, 'styles');
const stylesRoot = path.join(__dirname, 'styles');
if (fs.existsSync(stylesRoot)) {
  copyDirRecursive(stylesRoot, stylesSrc);
  console.log('✓ Copied styles/ to src/styles/');
}

console.log('\n✅ All files copied successfully!\n');
console.log('Next steps:');
console.log('  npm run build    - Build for production');
console.log('  npm run dev      - Start development server');
