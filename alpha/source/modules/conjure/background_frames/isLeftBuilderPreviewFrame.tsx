// Module ID: 19922
// Function ID: 19923
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15553, 8002, 11221, 2]
// Exports: default

// Module 19922 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 8002 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11221 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15553 */;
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
