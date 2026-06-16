import fs from 'fs';
import path from 'path';

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let original = content;

  // Fix opacity replacements
  content = content.replace(/bg-white dark:bg-slate-800\/([0-9]+)/g, 'bg-white/$1 dark:bg-slate-800/$1');
  content = content.replace(/hover:bg-white dark:bg-slate-800\/([0-9]+)/g, 'hover:bg-white/$1 dark:hover:bg-slate-800/$1');
  content = content.replace(/hover:bg-slate-50 dark:bg-slate-900\/([0-9]+)/g, 'hover:bg-slate-50/$1 dark:hover:bg-slate-800/$1');
  
  // App.tsx
  // className="absolute top-6 left-6 z-20 w-10 h-10 bg-white dark:bg-slate-800/90 backdrop-blur rounded-full flex items-center justify-center text-slate-800 dark:text-white shadow-sm hover:bg-white dark:bg-slate-800 transition-colors"
  content = content.replace(/bg-white dark:bg-slate-800\/90/g, 'bg-white/90 dark:bg-slate-800/90');
  
  // Home.tsx
  // <button className="bg-white dark:bg-slate-800/10 hover:bg-white dark:bg-slate-800/20 backdrop-blur-md text-white border border-white/30 px-8 py-3.5 rounded-full font-bold text-lg transition-colors flex items-center justify-center gap-2">
  content = content.replace(/hover:bg-white dark:bg-slate-800\/20/g, 'hover:bg-white/20 dark:hover:bg-slate-800/20');
  
  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log(`Fixed ${filePath}`);
  }
}

function processDirectory(dirPath) {
  const files = fs.readdirSync(dirPath);
  for (const file of files) {
    const fullPath = path.join(dirPath, file);
    if (fs.statSync(fullPath).isDirectory()) {
      processDirectory(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      fixFile(fullPath);
    }
  }
}

processDirectory('./src/pages');
processDirectory('./src/components');
// Also process App.tsx in root src
fixFile('./src/App.tsx');
