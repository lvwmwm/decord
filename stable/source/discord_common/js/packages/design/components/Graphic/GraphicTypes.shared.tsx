// Module ID: 10810
// Function ID: 10811
// Dependencies: [2]
// Exports: getAnimatedAssetAspectRatio

// Module 10810
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/design/components/Graphic/GraphicTypes.shared.tsx");

export function getAnimatedAssetAspectRatio(animation) {
  return animation.asset.width / animation.asset.height;
}
