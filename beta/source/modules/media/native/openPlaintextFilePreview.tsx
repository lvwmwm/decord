// Module ID: 12137
// Function ID: 12138
// Name: openPlaintextFilePreview
// Dependencies: [6188, 12138, 2121, 2]
// Exports: openPlaintextFilePreview

// Module 12137 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2121 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 6188 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12138, dependencyMap.paths), merged, PlaintextFilePreview);
}
