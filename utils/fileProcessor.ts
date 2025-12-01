import { FileEntry, IGNORED_DIRECTORIES, IGNORED_EXTENSIONS } from '../types';

export const isBinaryFile = (fileName: string): boolean => {
  const ext = '.' + fileName.split('.').pop()?.toLowerCase();
  return IGNORED_EXTENSIONS.includes(ext);
};

export const shouldIgnorePath = (path: string): boolean => {
  const parts = path.split('/');
  return parts.some(part => IGNORED_DIRECTORIES.includes(part));
};

export const readFileContent = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      resolve(event.target?.result as string || '');
    };
    reader.onerror = (error) => reject(error);
    reader.readAsText(file);
  });
};

export const processFiles = async (
  fileList: FileList, 
  onProgress: (current: number, total: number) => void
): Promise<FileEntry[]> => {
  const processedFiles: FileEntry[] = [];
  const filesArray = Array.from(fileList);
  const total = filesArray.length;

  for (let i = 0; i < total; i++) {
    const file = filesArray[i];
    onProgress(i + 1, total);

    // webkitRelativePath gives us "folder/subfolder/file.ext"
    const path = file.webkitRelativePath || file.name;
    
    if (shouldIgnorePath(path)) continue;
    if (isBinaryFile(file.name)) continue;
    // Skip large files (> 500KB) to avoid browser freezing/token limits
    if (file.size > 500 * 1024) continue; 

    try {
      const content = await readFileContent(file);
      // Basic check for binary content that might have slipped through extension check
      // If content has excessive null bytes, skip it
      if (content.includes('\0')) continue;

      processedFiles.push({
        path,
        name: file.name,
        content,
        size: file.size,
        extension: file.name.split('.').pop() || ''
      });
    } catch (err) {
      console.warn(`Failed to read file ${path}`, err);
    }
  }

  return processedFiles.sort((a, b) => a.path.localeCompare(b.path));
};