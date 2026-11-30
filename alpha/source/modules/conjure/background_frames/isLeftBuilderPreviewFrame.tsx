// Module ID: 15961
// Function ID: 15962
// Name: isLeftBuilderPreviewFrame
// Dependencies: [14748, 7678, 6946, 2]
// Exports: default

// Module 15961 (isLeftBuilderPreviewFrame)
import isConjureApplicationDefault from "isConjureApplication" /* 6946 */;
import conjurePreviewSurface from "conjurePreviewSurface" /* 7678 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 14748 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/background_frames/isLeftBuilderPreviewFrame.tsx");

export default function isLeftBuilderPreviewFrame(surface) {
  const obj = conjurePreviewSurface;
  const result = obj.isConjurePreviewSurface(surface.surface) && isConjureApplicationDefault(surface.applicationId) && ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId;
  return result;
};
