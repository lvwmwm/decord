// Module ID: 13125
// Function ID: 13126
// Name: canLaunchContextlessFrame
// Dependencies: [12252, 5438, 2]
// Exports: canLaunchContextlessFrame

// Module 13125 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5438 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12252 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
