// Module ID: 19903
// Function ID: 19904
// Name: isConjureAppChannelFrame
// Dependencies: [5579, 7998, 11216, 2]
// Exports: default

// Module 19903 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11216 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7998);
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
