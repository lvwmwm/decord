// Module ID: 12129
// Function ID: 12130
// Name: openPlaintextFilePreview
// Dependencies: [5809, 12130, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12129 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12130, dependencyMap.paths), merged, PlaintextFilePreview);
}
