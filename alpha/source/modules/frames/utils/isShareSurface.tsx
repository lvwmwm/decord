// Module ID: 16714
// Function ID: 16715
// Name: isShareSurface
// Dependencies: [5482, 2]
// Exports: default

// Module 16714 (isShareSurface)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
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
