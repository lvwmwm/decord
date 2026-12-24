// Module ID: 11081
// Function ID: 11082
// Name: ConjurePreviewMode
// Dependencies: [5579, 4497, 1114, 2]
// Exports: getPreviewFrameSurfaceLabel

// Module 11081 (ConjurePreviewMode)
import intl2 from "intl" /* 1114 */;
import _modDef4497 from "module_4497" /* 4497 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = _modDef4497.xI4N6Q;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4497.oWMDh6;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = _modDef4497["0ICBnS"];
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = intl2.intl;
  return intl.string(obj[surface]);
}
