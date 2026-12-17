// Module ID: 16623
// Function ID: 16624
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15321, 7915, 12418, 2]
// Exports: default

// Module 16623 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7915 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12418 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15321 */;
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
