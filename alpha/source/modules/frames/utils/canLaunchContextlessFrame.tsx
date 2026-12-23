// Module ID: 13600
// Function ID: 13601
// Name: canLaunchContextlessFrame
// Dependencies: [11199, 5581, 2]
// Exports: canLaunchContextlessFrame

// Module 13600 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11199 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
