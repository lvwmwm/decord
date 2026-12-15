// Module ID: 16491
// Function ID: 16492
// Name: isConjureAppChannelFrame
// Dependencies: [5436, 7830, 12276, 2]
// Exports: default

// Module 16491 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5436 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12276 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7830);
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
