// Module ID: 10633
// Function ID: 10634
// Name: useAvatarDecorationPreviewSizes
// Dependencies: [1503, 9030, 2]
// Exports: useAvatarDecorationPreviewSizes

// Module 10633 (useAvatarDecorationPreviewSizes)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import AvatarDecorationSampleV2 from "AvatarDecorationSampleV2" /* 9030 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/useAvatarDecorationPreviewSizes.tsx");

export function useAvatarDecorationPreviewSizes() {
  size = useWindowDimensionsDefault();
  const result = 2 * Math.min(size.width, size.height) / 3;
  const obj = { avatarDecorationSize: result, avatarSize: result * AvatarDecorationSampleV2.avatarPlaceholderSizeRatio };
  return obj;
}
