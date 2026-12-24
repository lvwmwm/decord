// Module ID: 13598
// Function ID: 13599
// Name: canLaunchContextlessFrame
// Dependencies: [11197, 5579, 2]
// Exports: canLaunchContextlessFrame

// Module 13598 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5579 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11197 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
