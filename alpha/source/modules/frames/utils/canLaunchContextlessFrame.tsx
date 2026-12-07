// Module ID: 13030
// Function ID: 13031
// Name: canLaunchContextlessFrame
// Dependencies: [12147, 5383, 2]
// Exports: canLaunchContextlessFrame

// Module 13030 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5383 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12147 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
