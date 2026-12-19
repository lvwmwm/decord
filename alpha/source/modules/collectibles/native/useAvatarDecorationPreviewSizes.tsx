// Module ID: 10514
// Function ID: 10515
// Name: useAvatarDecorationPreviewSizes
// Dependencies: [1502, 8912, 2]
// Exports: useAvatarDecorationPreviewSizes

// Module 10514 (useAvatarDecorationPreviewSizes)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1502 */;
import AvatarDecorationSampleV2 from "AvatarDecorationSampleV2" /* 8912 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/useAvatarDecorationPreviewSizes.tsx");

export function useAvatarDecorationPreviewSizes() {
  size = useWindowDimensionsDefault();
  const result = 2 * Math.min(size.width, size.height) / 3;
  const obj = { avatarDecorationSize: result, avatarSize: result * AvatarDecorationSampleV2.avatarPlaceholderSizeRatio };
  return obj;
}
