// Module ID: 12691
// Function ID: 12692
// Name: openPlaintextFilePreview
// Dependencies: [5974, 12692, 2128, 2]
// Exports: openPlaintextFilePreview

// Module 12691 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5974 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12692, dependencyMap.paths), merged, PlaintextFilePreview);
}
