// Module ID: 12030
// Function ID: 12031
// Name: openPlaintextFilePreview
// Dependencies: [5755, 12031, 2124, 2]
// Exports: openPlaintextFilePreview

// Module 12030 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5755 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12031, dependencyMap.paths), merged, PlaintextFilePreview);
}
