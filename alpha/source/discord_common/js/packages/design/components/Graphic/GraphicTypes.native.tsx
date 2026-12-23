// Module ID: 5529
// Function ID: 5530
// Name: GraphicTypes
// Dependencies: [5530, 2]
// Exports: getGraphicOwnAspectRatio, isAnimatedAsset, isIllustration, isImage, isRive

// Module 5529 (GraphicTypes)
import _mod5530 from "module_5530" /* 5530 */;
import size from "module_2" /* 2 */;

const result = size.fileFinishedImporting("../discord_common/js/packages/design/components/Graphic/GraphicTypes.native.tsx");

export function isImage(type) {
  return "image" === type.type;
}
export function isRive(merged) {
  return "rive" === merged.type;
}
export function isAnimatedAsset(graphic) {
  return "animated-asset" === graphic.type;
}
export function isIllustration(graphic) {
  return "illustration" === graphic.type;
}
export function getGraphicOwnAspectRatio(graphic) {
  let animatedAssetAspectRatio;
  if ("animated-asset" === graphic.type) {
    const obj2 = _mod5530;
    animatedAssetAspectRatio = obj2.getAnimatedAssetAspectRatio(graphic.animation);
  } else if ("illustration" === graphic.type) {
    const obj = _mod5530;
    animatedAssetAspectRatio = obj.getIllustrationAspectRatio(graphic.illustration);
  }
  return animatedAssetAspectRatio;
}
