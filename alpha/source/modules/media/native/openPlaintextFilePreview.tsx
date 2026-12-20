// Module ID: 12448
// Function ID: 12449
// Name: openPlaintextFilePreview
// Dependencies: [5875, 12449, 2127, 2]
// Exports: openPlaintextFilePreview

// Module 12448 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5875 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12449, dependencyMap.paths), merged, PlaintextFilePreview);
}
