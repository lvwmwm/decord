// Module ID: 16372
// Function ID: 16373
// Name: isConjureAppChannelFrame
// Dependencies: [5386, 7772, 12163, 2]
// Exports: default

// Module 16372 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5386 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12163 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7772);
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
