// Module ID: 13145
// Function ID: 13146
// Name: canLaunchContextlessFrame
// Dependencies: [12271, 5436, 2]
// Exports: canLaunchContextlessFrame

// Module 13145 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5436 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12271 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
