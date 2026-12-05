// Module ID: 16233
// Function ID: 16234
// Name: isLeftBuilderPreviewFrame
// Dependencies: [14959, 7798, 12064, 2]
// Exports: default

// Module 16233 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7798 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12064 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 14959 */;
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
