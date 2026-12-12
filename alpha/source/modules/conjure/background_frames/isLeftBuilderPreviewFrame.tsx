// Module ID: 16489
// Function ID: 16490
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15190, 7830, 12274, 2]
// Exports: default

// Module 16489 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7830 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12274 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15190 */;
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
