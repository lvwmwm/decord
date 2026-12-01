// Module ID: 11322
// Function ID: 11323
// Name: GiftAnimationData
// Dependencies: [1390, 11321, 11323, 11324, 11325, 11326, 11327, 11328, 11329, 11330, 11331, 11332, 11333, 11334, 11335, 11336, 11337, 11338, 11339, 11340, 11341, 11342, 11343, 11344, 11345, 11346, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 11322 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 11321 */;
import AssetRegistry from "AssetRegistry" /* 11323 */;
import AssetRegistry2 from "AssetRegistry" /* 11324 */;
import AssetRegistry3 from "AssetRegistry" /* 11325 */;
import AssetRegistry4 from "AssetRegistry" /* 11326 */;
import AssetRegistry5 from "AssetRegistry" /* 11327 */;
import AssetRegistry6 from "AssetRegistry" /* 11328 */;
import AssetRegistry7 from "AssetRegistry" /* 11329 */;
import AssetRegistry8 from "AssetRegistry" /* 11330 */;
import AssetRegistry9 from "AssetRegistry" /* 11331 */;
import AssetRegistry10 from "AssetRegistry" /* 11332 */;
import AssetRegistry11 from "AssetRegistry" /* 11333 */;
import AssetRegistry12 from "AssetRegistry" /* 11334 */;
import AssetRegistry13 from "AssetRegistry" /* 11335 */;
import AssetRegistry14 from "AssetRegistry" /* 11336 */;
import AssetRegistry15 from "AssetRegistry" /* 11337 */;
import AssetRegistry16 from "AssetRegistry" /* 11338 */;
import AssetRegistry17 from "AssetRegistry" /* 11339 */;
import AssetRegistry18 from "AssetRegistry" /* 11340 */;
import AssetRegistry19 from "AssetRegistry" /* 11341 */;
import AssetRegistry20 from "AssetRegistry" /* 11342 */;
import AssetRegistry21 from "AssetRegistry" /* 11343 */;
import AssetRegistry22 from "AssetRegistry" /* 11344 */;
import AssetRegistry23 from "AssetRegistry" /* 11345 */;
import AssetRegistry24 from "AssetRegistry" /* 11346 */;
import size from "module_2" /* 2 */;

const PremiumGiftStyles = PremiumConstants.PremiumGiftStyles;
const LottieType = { JSON: 0, [0]: "JSON", LOTTIE: 1, [1]: "LOTTIE" };
const result = size.fileFinishedImporting("modules/premium/native/utils/GiftAnimationData.tsx");

export { LottieType };
export function getLottieType(giftStyle) {
  let _JSON;
  if (giftStyle === PremiumGiftStyles.NITROWEEN_STANDARD) {
    _JSON = obj.LOTTIE;
  } else {
    _JSON = obj.JSON;
  }
  return _JSON;
}
export function getGiftAnimationData(giftStyle, ACTION) {
  if (PremiumGiftStyles.STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry2;
    } else {
      return AssetRegistry3;
    }
  } else if (PremiumGiftStyles.CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry4;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry5;
    } else {
      return AssetRegistry6;
    }
  } else if (PremiumGiftStyles.CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry7;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry8;
    } else {
      return AssetRegistry9;
    }
  } else if (PremiumGiftStyles.COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry10;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry11;
    } else {
      return AssetRegistry12;
    }
  } else if (PremiumGiftStyles.SEASONAL_STANDARD_BOX === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry13;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry14;
    } else {
      return AssetRegistry15;
    }
  } else if (PremiumGiftStyles.SEASONAL_CAKE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry16;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry17;
    } else {
      return AssetRegistry18;
    }
  } else if (PremiumGiftStyles.SEASONAL_CHEST === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry19;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry20;
    } else {
      return AssetRegistry21;
    }
  } else if (PremiumGiftStyles.SEASONAL_COFFEE === giftStyle) {
    if (PremiumGiftingUtils.AnimationState.IDLE === ACTION) {
      return AssetRegistry22;
    } else if (PremiumGiftingUtils.AnimationState.LOOP === ACTION) {
      return AssetRegistry23;
    } else {
      return AssetRegistry24;
    }
  } else {
    if (PremiumGiftStyles.SNOWGLOBE !== giftStyle) {
      if (PremiumGiftStyles.BOX !== giftStyle) {
        const CUP = tmp.CUP;
      }
    }
    const _Error = Error;
    throw Error();
  }
}
