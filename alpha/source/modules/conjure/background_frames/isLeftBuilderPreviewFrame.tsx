// Module ID: 16461
// Function ID: 16462
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15170, 7828, 12258, 2]
// Exports: default

// Module 16461 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7828 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12258 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15170 */;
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
