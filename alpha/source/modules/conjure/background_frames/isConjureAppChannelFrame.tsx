// Module ID: 16744
// Function ID: 16745
// Name: isConjureAppChannelFrame
// Dependencies: [5510, 7928, 12448, 2]
// Exports: default

// Module 16744 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12448 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7928);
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
