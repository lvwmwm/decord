// Module ID: 19905
// Function ID: 19906
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15539, 7998, 11216, 2]
// Exports: default

// Module 19905 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7998 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11216 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15539 */;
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
