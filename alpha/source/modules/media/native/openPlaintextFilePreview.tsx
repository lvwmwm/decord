// Module ID: 11940
// Function ID: 11941
// Name: openPlaintextFilePreview
// Dependencies: [5783, 11941, 2124, 2]
// Exports: openPlaintextFilePreview

// Module 11940 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(11941, dependencyMap.paths), merged, PlaintextFilePreview);
}
