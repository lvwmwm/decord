// Module ID: 13364
// Function ID: 13365
// Name: canLaunchContextlessFrame
// Dependencies: [12442, 5510, 2]
// Exports: canLaunchContextlessFrame

// Module 13364 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5510 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12442 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
