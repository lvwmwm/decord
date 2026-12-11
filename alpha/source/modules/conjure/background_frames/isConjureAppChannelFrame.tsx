// Module ID: 16441
// Function ID: 16442
// Name: isConjureAppChannelFrame
// Dependencies: [5434, 7823, 12241, 2]
// Exports: default

// Module 16441 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5434 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12241 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7823);
const result = size.fileFinishedImporting("modules/conjure/background_frames/isConjureAppChannelFrame.tsx");

export default function isConjureAppChannelFrame(surface) {
  let tmp3 = surface.surface.type === EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL;
  if (tmp3) {
    const tmpResult = conjurePreviewSurface;
    tmp3 = !tmpResult.isConjurePreviewSurface(surface.surface);
  }
  if (tmp3) {
    tmp3 = isConjureApplicationDefault(surface.applicationId);
  }
  return tmp3;
};
