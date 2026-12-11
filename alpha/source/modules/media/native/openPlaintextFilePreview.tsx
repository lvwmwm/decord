// Module ID: 12117
// Function ID: 12118
// Name: openPlaintextFilePreview
// Dependencies: [5806, 12118, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12117 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5806 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12118, dependencyMap.paths), merged, PlaintextFilePreview);
}
