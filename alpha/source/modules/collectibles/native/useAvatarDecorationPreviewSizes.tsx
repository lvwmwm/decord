// Module ID: 10634
// Function ID: 10635
// Name: useAvatarDecorationPreviewSizes
// Dependencies: [1503, 9029, 2]
// Exports: useAvatarDecorationPreviewSizes

// Module 10634 (useAvatarDecorationPreviewSizes)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import AvatarDecorationSampleV2 from "AvatarDecorationSampleV2" /* 9029 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/useAvatarDecorationPreviewSizes.tsx");

export function useAvatarDecorationPreviewSizes() {
  size = useWindowDimensionsDefault();
  const result = 2 * Math.min(size.width, size.height) / 3;
  const obj = { avatarDecorationSize: result, avatarSize: result * AvatarDecorationSampleV2.avatarPlaceholderSizeRatio };
  return obj;
}
