// Module ID: 16361
// Function ID: 16362
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15072, 7768, 12153, 2]
// Exports: default

// Module 16361 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7768 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12153 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15072 */;
import size from "module_2" /* 2 */;

let result = size.fileFinishedImporting("modules/conjure/background_frames/isLeftBuilderPreviewFrame.tsx");

export default function isLeftBuilderPreviewFrame(surface) {
  const obj = conjurePreviewSurface;
  let result = obj.isConjurePreviewSurface(surface.surface);
  if (result) {
    result = isConjureApplicationDefault(surface.applicationId);
  }
  if (result) {
    result = ConjureBuilderPreviewStore.getBuilderPreviewApplicationId() !== surface.applicationId;
  }
  if (result) {
    const tmpResult = conjurePreviewSurface;
    result = tmpResult.getConjureBuilderPreviewShownFrameId(surface.applicationId) === surface.id;
  }
  return result;
};
