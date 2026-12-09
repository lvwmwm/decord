// Module ID: 13065
// Function ID: 13066
// Name: canLaunchContextlessFrame
// Dependencies: [12192, 5400, 2]
// Exports: canLaunchContextlessFrame

// Module 13065 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5400 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12192 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
