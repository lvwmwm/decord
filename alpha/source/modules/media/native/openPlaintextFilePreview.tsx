// Module ID: 12039
// Function ID: 12040
// Name: openPlaintextFilePreview
// Dependencies: [5758, 12040, 2124, 2]
// Exports: openPlaintextFilePreview

// Module 12039 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2124 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5758 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12040, dependencyMap.paths), merged, PlaintextFilePreview);
}
