export interface FileEntry {
  path: string;
  name: string;
  content: string;
  size: number;
  extension: string;
}

export interface ProcessingStats {
  totalFiles: number;
  processedFiles: number;
  totalSize: number;
  skippedFiles: number;
}

export enum OutputFormat {
  XML = 'XML',
  MARKDOWN = 'MARKDOWN',
  JSON = 'JSON'
}

export const IGNORED_DIRECTORIES = [
  'node_modules',
  '.git',
  '.next',
  'dist',
  'build',
  'coverage',
  '.vscode',
  '.idea',
  '__pycache__',
  'target', // Rust/Java
  'bin',
  'obj'
];

export const IGNORED_EXTENSIONS = [
  '.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.webp',
  '.mp4', '.mov', '.mp3', '.wav',
  '.pdf', '.zip', '.tar', '.gz', '.7z', '.rar',
  '.exe', '.dll', '.so', '.dylib', '.class', '.jar',
  '.pyc', '.tsbuildinfo', '.lock'
];