// Module ID: 11771
// Function ID: 11772
// Name: GiftBoxAnimation
// Dependencies: [19, 5190, 1391, 21, 504, 5964, 11772, 11773, 11774, 10519, 10528, 10525, 10522, 10531, 10534, 10537, 10540, 6591, 2]
// Exports: default

// Module 11771 (GiftBoxAnimation)
import Fragment from "Fragment" /* 21 */;
import get_initialized from "get initialized" /* 504 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import LottieAnimationViewDefault from "LottieAnimationView" /* 6591 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5190 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;

let tmp;
const merged5 = tmp(5964);
const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const jsx = Fragment.jsx;
const result = size.fileFinishedImporting("modules/premium/native/gift_code_modal/GiftBoxAnimation.tsx");

export default function GiftBoxAnimation(giftStyle) {
  let useReducedMotion;
  const f101912 = () => require("AssetRegistry");
  giftStyle = giftStyle.giftStyle;
  get_initialized;
  [][0] = AccessibilityStore;
  if (null == giftStyle) {
    return null;
  } else {
    const str = merged5;
    const match = str.match(giftStyle);
    const withResult = match.with(PremiumGiftStyles.SNOWGLOBE, () => require("AssetRegistry"));
    const withResult1 = withResult.with(PremiumGiftStyles.BOX, () => require("AssetRegistry"));
    const withResult2 = withResult1.with(PremiumGiftStyles.CUP, () => require("AssetRegistry"));
    const withResult3 = withResult2.with(PremiumGiftStyles.STANDARD_BOX, () => require("AssetRegistry"));
    const withResult4 = withResult3.with(PremiumGiftStyles.COFFEE, () => require("AssetRegistry"));
    const withResult5 = withResult4.with(PremiumGiftStyles.CHEST, () => require("AssetRegistry"));
    const withResult6 = withResult5.with(PremiumGiftStyles.CAKE, () => require("AssetRegistry"));
    const withResult7 = withResult6.with(PremiumGiftStyles.SEASONAL_STANDARD_BOX, () => require("AssetRegistry"));
    const withResult8 = withResult7.with(PremiumGiftStyles.SEASONAL_CAKE, () => require("AssetRegistry"));
    const withResult9 = withResult8.with(PremiumGiftStyles.SEASONAL_CHEST, () => require("AssetRegistry"));
    const withResult10 = withResult9.with(PremiumGiftStyles.SEASONAL_COFFEE, () => require("AssetRegistry"));
    withResult10.otherwise(f101912);
    return jsx(LottieAnimationViewDefault, { source: withResult10.otherwise(f101912), autoPlay: !tmp4, style: { width: 320, height: 212 } });
  }
};
