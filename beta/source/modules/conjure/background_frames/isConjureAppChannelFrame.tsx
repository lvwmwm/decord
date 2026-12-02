// Module ID: 16017
// Function ID: 16018
// Name: isConjureAppChannelFrame
// Dependencies: [5745, 7735, 7003, 2]
// Exports: default

// Module 16017 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5745 */;
import isConjureApplicationDefault from "isConjureApplication" /* 7003 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7735);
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
