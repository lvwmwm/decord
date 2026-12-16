// Module ID: 12032
// Function ID: 12033
// Name: openPlaintextFilePreview
// Dependencies: [5757, 12033, 2124, 2]
// Exports: openPlaintextFilePreview

// Module 12032 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5757 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12033, dependencyMap.paths), merged, PlaintextFilePreview);
}
