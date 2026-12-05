// Module ID: 12928
// Function ID: 12929
// Name: canLaunchContextlessFrame
// Dependencies: [12058, 5415, 2]
// Exports: canLaunchContextlessFrame

// Module 12928 (canLaunchContextlessFrame)
import EmbeddedSurfaceType from "EmbeddedSurfaceType" /* 5415 */;
import getFrameSurfaces from "getFrameSurfaces" /* 12058 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("modules/frames/utils/canLaunchContextlessFrame.tsx");

export function canLaunchContextlessFrame(application) {
  const obj = getFrameSurfaces;
  const frameSurfaces = obj.getFrameSurfaces(application);
  return frameSurfaces.has(EmbeddedSurfaceType.EmbeddedSurfaceType.MAIN);
}
