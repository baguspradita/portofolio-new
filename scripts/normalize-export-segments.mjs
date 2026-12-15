import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.resolve(process.cwd(), "out");
const SEGMENT_DIR_PREFIX = "__next.";

function collectNestedFiles(directoryPath, baseDirPath = directoryPath, results = []) {
  const entries = fs.readdirSync(directoryPath, { withFileTypes: true });
  for (const entry of entries) {
    const fullPath = path.join(directoryPath, entry.name);
    if (entry.isDirectory()) {
      collectNestedFiles(fullPath, baseDirPath, results);
      continue;
    }
    if (entry.isFile()) {
      results.push({
        sourcePath: fullPath,
        relativePath: path.relative(baseDirPath, fullPath),
      });
    }
  }
  return results;
}

function findSegmentDirectories(directoryPath, results = []) {
  const entries = fs.readdirSync(directoryPath, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }
    const fullPath = path.join(directoryPath, entry.name);
    if (entry.name.startsWith(SEGMENT_DIR_PREFIX)) {
      results.push({
        dirPath: fullPath,
        dirName: entry.name,
        parentDir: directoryPath,
      });
      continue;
    }
    findSegmentDirectories(fullPath, results);
  }
  return results;
}

// Next.js 16.2.9 on Windows passes backslash-separated relative paths into
// convertSegmentPathToStaticExportFilename(), creating __next.<seg>/... folders
// instead of flat __next.<seg>....txt files expected by the client router.
function normalizeStaticExportSegments(outDir) {
  if (!fs.existsSync(outDir)) {
    throw new Error(`Static export directory not found: ${outDir}`);
  }

  const segmentDirectories = findSegmentDirectories(outDir);
  if (segmentDirectories.length === 0) {
    return { directoriesNormalized: 0, filesMoved: 0 };
  }

  let filesMoved = 0;
  for (const { dirPath, dirName, parentDir } of segmentDirectories) {
    const nestedFiles = collectNestedFiles(dirPath);
    for (const { sourcePath, relativePath } of nestedFiles) {
      const dotJoinedRelative = relativePath.split(path.sep).join(".");
      const targetFilename = `${dirName}.${dotJoinedRelative}`;
      const targetPath = path.join(parentDir, targetFilename);
      fs.renameSync(sourcePath, targetPath);
      filesMoved += 1;
    }
    fs.rmSync(dirPath, { recursive: true, force: true });
  }

  return {
    directoriesNormalized: segmentDirectories.length,
    filesMoved,
  };
}

const summary = normalizeStaticExportSegments(OUT_DIR);
console.log(
  `Normalized static RSC segment files: ${summary.filesMoved} file(s) from ${summary.directoriesNormalized} directory(ies).`
);
