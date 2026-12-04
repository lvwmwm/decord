// Module ID: 16232
// Function ID: 16233
// Name: isLeftBuilderPreviewFrame
// Dependencies: [14957, 7796, 12063, 2]
// Exports: default

// Module 16232 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7796 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12063 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 14957 */;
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
