// Module ID: 12147
// Function ID: 12148
// Name: openPlaintextFilePreview
// Dependencies: [5809, 12148, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12147 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5809 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12148, dependencyMap.paths), merged, PlaintextFilePreview);
}
