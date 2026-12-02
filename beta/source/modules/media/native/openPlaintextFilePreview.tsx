// Module ID: 12136
// Function ID: 12137
// Name: openPlaintextFilePreview
// Dependencies: [6188, 12137, 2121, 2]
// Exports: openPlaintextFilePreview

// Module 12136 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12137, dependencyMap.paths), merged, PlaintextFilePreview);
}
