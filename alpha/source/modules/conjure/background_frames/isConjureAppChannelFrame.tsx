// Module ID: 16162
// Function ID: 16163
// Name: isConjureAppChannelFrame
// Dependencies: [5351, 7731, 11996, 2]
// Exports: default

// Module 16162 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5351 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11996 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7731);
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
