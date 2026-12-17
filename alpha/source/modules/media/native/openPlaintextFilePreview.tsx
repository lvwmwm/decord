// Module ID: 12289
// Function ID: 12290
// Name: openPlaintextFilePreview
// Dependencies: [5894, 12290, 2127, 2]
// Exports: openPlaintextFilePreview

// Module 12289 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2127 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5894 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12290, dependencyMap.paths), merged, PlaintextFilePreview);
}
