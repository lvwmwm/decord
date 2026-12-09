// Module ID: 10768
// Function ID: 10769
// Name: ConjurePreviewMode
// Dependencies: [5385, 4340, 1113, 2]
// Exports: getPreviewFrameSurfaceLabel

// Module 10768 (ConjurePreviewMode)
import intl2 from "intl" /* 1113 */;
import _modDef4340 from "module_4340" /* 4340 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5385 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = _modDef4340.xI4N6Q;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4340.oWMDh6;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = _modDef4340["0ICBnS"];
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = intl2.intl;
  return intl.string(obj[surface]);
}
