// Module ID: 10628
// Function ID: 10629
// Name: useAvatarDecorationPreviewSizes
// Dependencies: [1503, 9026, 2]
// Exports: useAvatarDecorationPreviewSizes

// Module 10628 (useAvatarDecorationPreviewSizes)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import AvatarDecorationSampleV2 from "AvatarDecorationSampleV2" /* 9026 */;
import size_mod from "module_2" /* 2 */;

let size = size_mod;
let result = size.fileFinishedImporting("modules/collectibles/native/useAvatarDecorationPreviewSizes.tsx");

export function useAvatarDecorationPreviewSizes() {
  size = useWindowDimensionsDefault();
  const result = 2 * Math.min(size.width, size.height) / 3;
  const obj = { avatarDecorationSize: result, avatarSize: result * AvatarDecorationSampleV2.avatarPlaceholderSizeRatio };
  return obj;
}
