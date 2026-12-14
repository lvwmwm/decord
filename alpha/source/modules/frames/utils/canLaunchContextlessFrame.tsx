// Module ID: 13144
// Function ID: 13145
// Name: canLaunchContextlessFrame
// Dependencies: [12270, 5436, 2]
// Exports: canLaunchContextlessFrame

// Module 13144 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5436 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12270 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
