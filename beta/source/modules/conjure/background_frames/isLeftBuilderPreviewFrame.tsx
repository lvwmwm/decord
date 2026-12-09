// Module ID: 16362
// Function ID: 16363
// Name: isLeftBuilderPreviewFrame
// Dependencies: [15074, 7770, 12155, 2]
// Exports: default

// Module 16362 (isLeftBuilderPreviewFrame)
import conjurePreviewSurface from "conjurePreviewSurface" /* 7770 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12155 */;
import ConjureBuilderPreviewStore from "ConjureBuilderPreviewStore" /* 15074 */;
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
