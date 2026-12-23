// Module ID: 19905
// Function ID: 19906
// Name: isConjureAppChannelFrame
// Dependencies: [5581, 8000, 11218, 2]
// Exports: default

// Module 19905 (isConjureAppChannelFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import isConjureApplicationDefault from "isConjureApplication" /* 11218 */;
import size from "module_2" /* 2 */;

let tmp;
const conjurePreviewSurface = tmp(8000);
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
