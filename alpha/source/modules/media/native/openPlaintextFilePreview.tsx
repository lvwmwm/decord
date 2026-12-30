// Module ID: 12709
// Function ID: 12710
// Name: openPlaintextFilePreview
// Dependencies: [5974, 12710, 2128, 2]
// Exports: openPlaintextFilePreview

// Module 12709 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12710, dependencyMap.paths), merged, PlaintextFilePreview);
}
