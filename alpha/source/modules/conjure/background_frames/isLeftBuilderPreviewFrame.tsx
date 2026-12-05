// Module ID: 16304
// Function ID: 16305
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15028, 7767, 12116, 2]
// Exports: default

// Module 16304 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7767 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12116 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15028 */;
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
