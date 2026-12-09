// Module ID: 16401
// Function ID: 16402
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15111, 7789, 12198, 2]
// Exports: default

// Module 16401 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7789 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12198 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15111 */;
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
