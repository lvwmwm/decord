// Module ID: 10369
// Function ID: 10370
// Name: useAvatarDecorationPreviewSizes
// Dependencies: [1499, 8771, 2]
// Exports: useAvatarDecorationPreviewSizes

// Module 10369 (useAvatarDecorationPreviewSizes)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1499 */;
import AvatarDecorationSampleV2 from "AvatarDecorationSampleV2" /* 8771 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/useAvatarDecorationPreviewSizes.tsx");

export function useAvatarDecorationPreviewSizes() {
  size = useWindowDimensionsDefault();
  const result = 2 * Math.min(size.width, size.height) / 3;
  const obj = { avatarDecorationSize: result, avatarSize: result * AvatarDecorationSampleV2.avatarPlaceholderSizeRatio };
  return obj;
}
