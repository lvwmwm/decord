// Module ID: 16647
// Function ID: 16648
// Name: isShareSurface
// Dependencies: [5508, 2]
// Exports: default

// Module 16647 (isShareSurface)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5508 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/isShareSurface.tsx");

export default function isShareSurface(type) {
  type = undefined;
  if (type != null) {
    type = type.type;
  }
  let tmp2 = type === EmbeddedSurfaceType.EmbeddedSurfaceType.DEMO;
  if (!tmp2) {
    tmp2 = null != type && "shareModalId" in type && null != type.shareModalId;
    const tmp3 = null != type && "shareModalId" in type && null != type.shareModalId;
  }
  return tmp2;
};
