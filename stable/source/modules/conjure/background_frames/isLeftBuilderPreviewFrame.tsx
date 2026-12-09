// Module ID: 16019
// Function ID: 16020
// Name: isLeftBuilderPreviewFrame
// Dependencies: [14807, 7735, 7003, 2]
// Exports: default

// Module 16019 (isLeftBuilderPreviewFrame)
import isConjureApplicationDefault from "isConjureApplication" /* 7003 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7735 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 14807 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/background_frames/isLeftBuilderPreviewFrame.tsx");

export default function isLeftBuilderPreviewFrame(surface) {
  const obj = conjurePreviewSurface;
  const result = obj.isConjurePreviewSurface(surface.surface) && isConjureApplicationDefault(surface.applicationId) && ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId;
  return result;
};
