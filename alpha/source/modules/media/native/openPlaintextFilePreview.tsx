// Module ID: 12615
// Function ID: 12616
// Name: openPlaintextFilePreview
// Dependencies: [5973, 12616, 2128, 2]
// Exports: openPlaintextFilePreview

// Module 12615 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12616, dependencyMap.paths), merged, PlaintextFilePreview);
}
