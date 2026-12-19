// Module ID: 13435
// Function ID: 13436
// Name: canLaunchContextlessFrame
// Dependencies: [11040, 5482, 2]
// Exports: canLaunchContextlessFrame

// Module 13435 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5482 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11040 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
