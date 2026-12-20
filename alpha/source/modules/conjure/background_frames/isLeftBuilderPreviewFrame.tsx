// Module ID: 16807
// Function ID: 16808
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15418, 7900, 11059, 2]
// Exports: default

// Module 16807 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7900 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11059 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15418 */;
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
