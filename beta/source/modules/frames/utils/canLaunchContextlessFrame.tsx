// Module ID: 10144
// Function ID: 10145
// Name: canLaunchContextlessFrame
// Dependencies: [10145, 5745, 2]
// Exports: canLaunchContextlessFrame

// Module 10144 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5745 */;
import getFrameSurfaces from "getFrameSurfaces" /* 10145 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
