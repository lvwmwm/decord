// Module ID: 12491
// Function ID: 12492
// Name: openPlaintextFilePreview
// Dependencies: [5875, 12492, 2127, 2]
// Exports: openPlaintextFilePreview

// Module 12491 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12492, dependencyMap.paths), merged, PlaintextFilePreview);
}
