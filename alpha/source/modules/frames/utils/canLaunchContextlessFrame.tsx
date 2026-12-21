// Module ID: 13481
// Function ID: 13482
// Name: canLaunchContextlessFrame
// Dependencies: [11083, 5482, 2]
// Exports: canLaunchContextlessFrame

// Module 13481 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11083 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
