// Module ID: 11379
// Function ID: 11380
// Name: GiftAnimationData
// Dependencies: [1390, 11378, 11380, 11381, 11382, 11383, 11384, 11385, 11386, 11387, 11388, 11389, 11390, 11391, 11392, 11393, 11394, 11395, 11396, 11397, 11398, 11399, 11400, 11401, 11402, 11403, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 11379 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 11378 */;
import AssetRegistry from "AssetRegistry" /* 11380 */;
import AssetRegistry2 from "AssetRegistry" /* 11381 */;
import AssetRegistry3 from "AssetRegistry" /* 11382 */;
import AssetRegistry4 from "AssetRegistry" /* 11383 */;
import AssetRegistry5 from "AssetRegistry" /* 11384 */;
import AssetRegistry6 from "AssetRegistry" /* 11385 */;
import AssetRegistry7 from "AssetRegistry" /* 11386 */;
import AssetRegistry8 from "AssetRegistry" /* 11387 */;
import AssetRegistry9 from "AssetRegistry" /* 11388 */;
import AssetRegistry10 from "AssetRegistry" /* 11389 */;
import AssetRegistry11 from "AssetRegistry" /* 11390 */;
import AssetRegistry12 from "AssetRegistry" /* 11391 */;
import AssetRegistry13 from "AssetRegistry" /* 11392 */;
import AssetRegistry14 from "AssetRegistry" /* 11393 */;
import AssetRegistry15 from "AssetRegistry" /* 11394 */;
import AssetRegistry16 from "AssetRegistry" /* 11395 */;
import AssetRegistry17 from "AssetRegistry" /* 11396 */;
import AssetRegistry18 from "AssetRegistry" /* 11397 */;
import AssetRegistry19 from "AssetRegistry" /* 11398 */;
import AssetRegistry20 from "AssetRegistry" /* 11399 */;
import AssetRegistry21 from "AssetRegistry" /* 11400 */;
import AssetRegistry22 from "AssetRegistry" /* 11401 */;
import AssetRegistry23 from "AssetRegistry" /* 11402 */;
import AssetRegistry24 from "AssetRegistry" /* 11403 */;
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
