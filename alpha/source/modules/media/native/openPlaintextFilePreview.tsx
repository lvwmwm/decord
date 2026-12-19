// Module ID: 12446
// Function ID: 12447
// Name: openPlaintextFilePreview
// Dependencies: [5875, 12447, 2127, 2]
// Exports: openPlaintextFilePreview

// Module 12446 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12447, dependencyMap.paths), merged, PlaintextFilePreview);
}
