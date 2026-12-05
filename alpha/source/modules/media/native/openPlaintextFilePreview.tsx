// Module ID: 11941
// Function ID: 11942
// Name: openPlaintextFilePreview
// Dependencies: [5783, 11942, 2124, 2]
// Exports: openPlaintextFilePreview

// Module 11941 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5783 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(11942, dependencyMap.paths), merged, PlaintextFilePreview);
}
