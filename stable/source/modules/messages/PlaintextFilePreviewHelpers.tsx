// Module ID: 12045
// Function ID: 12046
// Name: PlaintextFilePreviewHelpers
// Dependencies: [11427, 2]
// Exports: isPlaintextPreviewableFile

// Module 12045 (PlaintextFilePreviewHelpers)
import AttachmentConstants from "AttachmentConstants" /* 11427 */;
import size from "module_2" /* 2 */;

const PLAINTEXT_FILE_EXTENSIONS = AttachmentConstants.PLAINTEXT_FILE_EXTENSIONS;
const set = new Set(["markdown", "md", "mkd", "mkdown"]);
const result = size.fileFinishedImporting("modules/messages/PlaintextFilePreviewHelpers.tsx");

export { PLAINTEXT_FILE_EXTENSIONS };
export function isPlaintextPreviewableFile(filename) {
  const has = PLAINTEXT_FILE_EXTENSIONS.has;
  const parts = filename.split(".");
  return has(parts.slice(-1)[0]);
}
export const MARKDOWN_LANGUAGES = set;
