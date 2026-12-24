// Module ID: 12613
// Function ID: 12614
// Name: openPlaintextFilePreview
// Dependencies: [5973, 12614, 2128, 2]
// Exports: openPlaintextFilePreview

// Module 12613 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2128 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5973 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(12614, dependencyMap.paths), merged, PlaintextFilePreview);
}
