// Module ID: 16582
// Function ID: 16583
// Name: isConjureAppChannelFrame
// Dependencies: [5502, 7900, 12407, 2]
// Exports: default

// Module 16582 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5502 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12407 */;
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
