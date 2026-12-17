// Module ID: 13341
// Function ID: 13342
// Name: canLaunchContextlessFrame
// Dependencies: [12412, 5508, 2]
// Exports: canLaunchContextlessFrame

// Module 13341 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5508 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12412 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
