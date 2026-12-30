// Module ID: 12248
// Function ID: 12249
// Name: canLaunchContextlessFrame
// Dependencies: [11222, 5581, 2]
// Exports: canLaunchContextlessFrame

// Module 12248 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5581 */;
import getFrameSurfaces from "getFrameSurfaces" /* 11222 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
