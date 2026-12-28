// Module ID: 13610
// Function ID: 13611
// Name: canLaunchContextlessFrame
// Dependencies: [11203, 5581, 2]
// Exports: canLaunchContextlessFrame

// Module 13610 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11203 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
