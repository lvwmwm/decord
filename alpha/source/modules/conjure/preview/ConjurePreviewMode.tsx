// Module ID: 10975
// Function ID: 10976
// Name: ConjurePreviewMode
// Dependencies: [5510, 4462, 1114, 2]
// Exports: getPreviewFrameSurfaceLabel

// Module 10975 (ConjurePreviewMode)
import intl2 from "intl" /* 1114 */;
import _modDef4462 from "module_4462" /* 4462 */;
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import size from "module_2" /* 2 */;

const obj = {};
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.APP_CHANNEL] = _modDef4462.xI4N6Q;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.VOICE_CHANNEL] = _modDef4462.oWMDh6;
obj[EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN] = _modDef4462["0ICBnS"];
const result = size.fileFinishedImporting("modules/conjure/preview/ConjurePreviewMode.tsx");

export const CONJURE_PREVIEW_MODE_ORDER = ["frame", "widget", "overlay", "bot"];
export function getPreviewFrameSurfaceLabel(surface) {
  const intl = intl2.intl;
  return intl.string(obj[surface]);
}
