// Module ID: 16231
// Function ID: 16232
// Name: isConjureAppChannelFrame
// Dependencies: [5415, 7798, 12064, 2]
// Exports: default

// Module 16231 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5415 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12064 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7798);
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
