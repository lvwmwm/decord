// Module ID: 12276
// Function ID: 12277
// Name: openPlaintextFilePreview
// Dependencies: [5878, 12277, 2126, 2]
// Exports: openPlaintextFilePreview

// Module 12276 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12277, dependencyMap.paths), merged, PlaintextFilePreview);
}
