// Module ID: 16810
// Function ID: 16811
// Name: isConjureAppChannelFrame
// Dependencies: [5482, 7900, 11102, 2]
// Exports: default

// Module 16810 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11102 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7900);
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
