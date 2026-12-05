// Module ID: 12987
// Function ID: 12988
// Name: canLaunchContextlessFrame
// Dependencies: [12110, 5383, 2]
// Exports: canLaunchContextlessFrame

// Module 12987 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5383 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12110 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
