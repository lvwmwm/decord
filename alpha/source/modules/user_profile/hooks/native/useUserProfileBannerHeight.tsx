// Module ID: 16207
// Function ID: 16208
// Name: useUserProfileBannerHeight
// Dependencies: [7884, 1503, 2]
// Exports: default

// Module 16207 (useUserProfileBannerHeight)
import useWindowDimensionsDefault from "useWindowDimensions" /* 1503 */;
import Constants from "Constants" /* 7884 */;
import size from "module_2" /* 2 */;

const BANNER_ASPECT_RATIO = Constants.BANNER_ASPECT_RATIO;
const result = size.fileFinishedImporting("modules/user_profile/hooks/native/useUserProfileBannerHeight.tsx");

export default function useUserProfileBannerHeight(arg0) {
  const width = useWindowDimensionsDefault().width;
  let bound = width;
  if (null != arg0) {
    const _Math = Math;
    bound = Math.min(width, arg0);
  }
  return Math.round(bound / BANNER_ASPECT_RATIO);
};
