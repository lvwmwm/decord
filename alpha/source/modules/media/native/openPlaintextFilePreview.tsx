// Module ID: 12074
// Function ID: 12075
// Name: openPlaintextFilePreview
// Dependencies: [5772, 12075, 2125, 2]
// Exports: openPlaintextFilePreview

// Module 12074 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2125 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5772 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12075, dependencyMap.paths), merged, PlaintextFilePreview);
}
