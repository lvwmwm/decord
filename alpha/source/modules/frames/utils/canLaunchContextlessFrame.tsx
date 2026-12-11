// Module ID: 13108
// Function ID: 13109
// Name: canLaunchContextlessFrame
// Dependencies: [12235, 5434, 2]
// Exports: canLaunchContextlessFrame

// Module 13108 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5434 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12235 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
