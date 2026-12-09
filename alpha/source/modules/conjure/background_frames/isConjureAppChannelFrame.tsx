// Module ID: 16399
// Function ID: 16400
// Name: isConjureAppChannelFrame
// Dependencies: [5400, 7789, 12198, 2]
// Exports: default

// Module 16399 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5400 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12198 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7789);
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
