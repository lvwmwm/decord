// Module ID: 10145
// Function ID: 10146
// Name: canLaunchContextlessFrame
// Dependencies: [10146, 5745, 2]
// Exports: canLaunchContextlessFrame

// Module 10145 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5745 */;
import getFrameSurfaces from "getFrameSurfaces" /* 10146 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
