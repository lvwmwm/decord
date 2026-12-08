// Module ID: 13040
// Function ID: 13041
// Name: canLaunchContextlessFrame
// Dependencies: [12157, 5386, 2]
// Exports: canLaunchContextlessFrame

// Module 13040 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5386 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12157 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
