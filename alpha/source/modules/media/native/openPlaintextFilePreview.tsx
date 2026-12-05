// Module ID: 11993
// Function ID: 11994
// Name: openPlaintextFilePreview
// Dependencies: [5754, 11994, 2124, 2]
// Exports: openPlaintextFilePreview

// Module 11993 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5754 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(11994, dependencyMap.paths), merged, PlaintextFilePreview);
}
