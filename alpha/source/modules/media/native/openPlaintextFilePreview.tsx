// Module ID: 12145
// Function ID: 12146
// Name: openPlaintextFilePreview
// Dependencies: [5809, 12146, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12145 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12146, dependencyMap.paths), merged, PlaintextFilePreview);
}
