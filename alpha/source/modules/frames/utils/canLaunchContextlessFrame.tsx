// Module ID: 12860
// Function ID: 12861
// Name: canLaunchContextlessFrame
// Dependencies: [11990, 5351, 2]
// Exports: canLaunchContextlessFrame

// Module 12860 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5351 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11990 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
