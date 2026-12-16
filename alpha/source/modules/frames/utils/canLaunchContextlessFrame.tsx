// Module ID: 13275
// Function ID: 13276
// Name: canLaunchContextlessFrame
// Dependencies: [12401, 5502, 2]
// Exports: canLaunchContextlessFrame

// Module 13275 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5502 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12401 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
