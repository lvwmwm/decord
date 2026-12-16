// Module ID: 16360
// Function ID: 16361
// Name: isConjureAppChannelFrame
// Dependencies: [5385, 7770, 12155, 2]
// Exports: default

// Module 16360 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5385 */;
import isConjureApplicationDefault from "isConjureApplication" /* 12155 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(7770);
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
