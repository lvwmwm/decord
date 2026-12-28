// Module ID: 19928
// Function ID: 19929
// Name: isConjureAppChannelFrame
// Dependencies: [5581, 8002, 11222, 2]
// Exports: default

// Module 19928 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11222 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(8002);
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
