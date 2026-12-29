// Module ID: 12170
// Function ID: 12171
// Name: isConjureAppChannelFrame
// Dependencies: [5581, 8003, 5583, 2]
// Exports: default

// Module 12170 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import isConjureApplicationDefault from "isConjureApplication" /* 5583 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(8003);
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
