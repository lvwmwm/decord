// Module ID: 10945
// Function ID: 10946
// Name: ConjurePreviewMode
// Dependencies: [5502, 4451, 1114, 2]
// Exports: getPreviewFrameSurfaceLabel

// Module 10945 (ConjurePreviewMode)
import intl2 from "intl" /* 1114 */;
import _modDef4451 from "module_4451" /* 4451 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5502 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = _modDef4451.xI4N6Q;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4451.oWMDh6;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = _modDef4451["0ICBnS"];
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = intl2.intl;
  return intl.string(obj[surface]);
}
