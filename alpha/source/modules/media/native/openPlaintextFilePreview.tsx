// Module ID: 11873
// Function ID: 11874
// Name: openPlaintextFilePreview
// Dependencies: [5719, 11874, 2123, 2]
// Exports: openPlaintextFilePreview

// Module 11873 (openPlaintextFilePreview)
import asyncRequire from "asyncRequire" /* 2123 */;
import ModalActionCreatorsDefault from "ModalActionCreators" /* 5719 */;
import size from "module_2" /* 2 */;

const PlaintextFilePreview = "PlaintextFilePreview";
const result = size.fileFinishedImporting("modules/media/native/openPlaintextFilePreview.tsx");

export const PLAINTEXT_FILE_PREVIEW_MODAL_KEY = "PlaintextFilePreview";
export function openPlaintextFilePreview(merged) {
  const obj = ModalActionCreatorsDefault;
  return obj.pushLazy(asyncRequire(11874, dependencyMap.paths), merged, PlaintextFilePreview);
}
