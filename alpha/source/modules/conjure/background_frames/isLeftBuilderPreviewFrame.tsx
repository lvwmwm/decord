// Module ID: 16812
// Function ID: 16813
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15423, 7900, 11102, 2]
// Exports: default

// Module 16812 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7900 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11102 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15423 */;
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
