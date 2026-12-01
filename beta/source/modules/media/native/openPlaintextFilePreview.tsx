// Module ID: 12079
// Function ID: 12080
// Name: openPlaintextFilePreview
// Dependencies: [6131, 12080, 2121, 2]
// Exports: openPlaintextFilePreview

// Module 12079 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6131 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12080, dependencyMap.paths), merged, PlaintextFilePreview);
}
