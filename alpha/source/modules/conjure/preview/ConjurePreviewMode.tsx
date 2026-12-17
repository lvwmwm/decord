// Module ID: 10957
// Function ID: 10958
// Name: ConjurePreviewMode
// Dependencies: [5508, 4454, 1114, 2]
// Exports: getPreviewFrameSurfaceLabel

// Module 10957 (ConjurePreviewMode)
import intl2 from "intl" /* 1114 */;
import _modDef4454 from "module_4454" /* 4454 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5508 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = _modDef4454.xI4N6Q;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4454.oWMDh6;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = _modDef4454["0ICBnS"];
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = intl2.intl;
  return intl.string(obj[surface]);
}
