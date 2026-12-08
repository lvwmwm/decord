// Module ID: 16374
// Function ID: 16375
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15085, 7772, 12163, 2]
// Exports: default

// Module 16374 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7772 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12163 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15085 */;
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
