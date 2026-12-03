// Module ID: 16164
// Function ID: 16165
// Name: isLeftBuilderPreviewFrame
// Dependencies: [14887, 7731, 11996, 2]
// Exports: default

// Module 16164 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7731 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11996 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 14887 */;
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
