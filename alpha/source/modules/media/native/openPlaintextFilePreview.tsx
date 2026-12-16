// Module ID: 12278
// Function ID: 12279
// Name: openPlaintextFilePreview
// Dependencies: [5878, 12279, 2126, 2]
// Exports: openPlaintextFilePreview

// Module 12278 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2126 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5878 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12279, dependencyMap.paths), merged, PlaintextFilePreview);
}
