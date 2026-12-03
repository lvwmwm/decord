// Module ID: 10353
// Function ID: 10354
// Name: GiftAnimationData
// Dependencies: [1390, 8535, 10354, 10355, 10356, 10357, 10358, 10359, 10360, 10361, 10362, 10363, 10364, 10365, 10366, 10367, 10368, 10369, 10370, 10371, 10372, 10373, 10374, 10375, 10376, 10377, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10353 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1390 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8535 */;
import AssetRegistry from "AssetRegistry" /* 10354 */;
import AssetRegistry2 from "AssetRegistry" /* 10355 */;
import AssetRegistry3 from "AssetRegistry" /* 10356 */;
import AssetRegistry4 from "AssetRegistry" /* 10357 */;
import AssetRegistry5 from "AssetRegistry" /* 10358 */;
import AssetRegistry6 from "AssetRegistry" /* 10359 */;
import AssetRegistry7 from "AssetRegistry" /* 10360 */;
import AssetRegistry8 from "AssetRegistry" /* 10361 */;
import AssetRegistry9 from "AssetRegistry" /* 10362 */;
import AssetRegistry10 from "AssetRegistry" /* 10363 */;
import AssetRegistry11 from "AssetRegistry" /* 10364 */;
import AssetRegistry12 from "AssetRegistry" /* 10365 */;
import AssetRegistry13 from "AssetRegistry" /* 10366 */;
import AssetRegistry14 from "AssetRegistry" /* 10367 */;
import AssetRegistry15 from "AssetRegistry" /* 10368 */;
import AssetRegistry16 from "AssetRegistry" /* 10369 */;
import AssetRegistry17 from "AssetRegistry" /* 10370 */;
import AssetRegistry18 from "AssetRegistry" /* 10371 */;
import AssetRegistry19 from "AssetRegistry" /* 10372 */;
import AssetRegistry20 from "AssetRegistry" /* 10373 */;
import AssetRegistry21 from "AssetRegistry" /* 10374 */;
import AssetRegistry22 from "AssetRegistry" /* 10375 */;
import AssetRegistry23 from "AssetRegistry" /* 10376 */;
import AssetRegistry24 from "AssetRegistry" /* 10377 */;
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
