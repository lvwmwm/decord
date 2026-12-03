// Module ID: 10612
// Function ID: 10613
// Name: ConjurePreviewMode
// Dependencies: [5351, 4356, 1112, 2]
// Exports: getPreviewFrameSurfaceLabel

// Module 10612 (ConjurePreviewMode)
import intl2 from "intl" /* 1112 */;
import _modDef4356 from "module_4356" /* 4356 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5351 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = _modDef4356.xI4N6Q;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4356.oWMDh6;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = _modDef4356["0ICBnS"];
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = intl2.intl;
  return intl.string(obj[surface]);
}
