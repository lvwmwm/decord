// Module ID: 15960
// Function ID: 15961
// Name: isConjureAppChannelFrame
// Dependencies: [5688, 7678, 6946, 2]
// Exports: default

// Module 15960 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5688 */;
import isConjureApplicationDefault from "isConjureApplication" /* 6946 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7678);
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
