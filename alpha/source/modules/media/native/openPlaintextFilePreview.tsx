// Module ID: 12319
// Function ID: 12320
// Name: openPlaintextFilePreview
// Dependencies: [5903, 12320, 2127, 2]
// Exports: openPlaintextFilePreview

// Module 12319 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5903 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12320, dependencyMap.paths), merged, PlaintextFilePreview);
}
