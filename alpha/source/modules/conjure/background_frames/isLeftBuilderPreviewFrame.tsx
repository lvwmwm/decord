// Module ID: 19907
// Function ID: 19908
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15541, 8000, 11218, 2]
// Exports: default

// Module 19907 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8000 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11218 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15541 */;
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
