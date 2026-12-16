// Module ID: 13032
// Function ID: 13033
// Name: canLaunchContextlessFrame
// Dependencies: [12149, 5385, 2]
// Exports: canLaunchContextlessFrame

// Module 13032 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5385 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12149 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
