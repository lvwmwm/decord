// Module ID: 16230
// Function ID: 16231
// Name: isConjureAppChannelFrame
// Dependencies: [5415, 7796, 12063, 2]
// Exports: default

// Module 16230 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5415 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12063 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7796);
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
