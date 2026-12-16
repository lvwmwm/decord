// Module ID: 13273
// Function ID: 13274
// Name: canLaunchContextlessFrame
// Dependencies: [12399, 5502, 2]
// Exports: canLaunchContextlessFrame

// Module 13273 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5502 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12399 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
