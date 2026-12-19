// Module ID: 16804
// Function ID: 16805
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15415, 7900, 11059, 2]
// Exports: default

// Module 16804 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7900 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11059 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15415 */;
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
