// Module ID: 10470
// Function ID: 10471
// Name: GiftAnimationData
// Dependencies: [1391, 8572, 10471, 10472, 10473, 10474, 10475, 10476, 10477, 10478, 10479, 10480, 10481, 10482, 10483, 10484, 10485, 10486, 10487, 10488, 10489, 10490, 10491, 10492, 10493, 10494, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10470 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8572 */;
import AssetRegistry from "AssetRegistry" /* 10471 */;
import AssetRegistry2 from "AssetRegistry" /* 10472 */;
import AssetRegistry3 from "AssetRegistry" /* 10473 */;
import AssetRegistry4 from "AssetRegistry" /* 10474 */;
import AssetRegistry5 from "AssetRegistry" /* 10475 */;
import AssetRegistry6 from "AssetRegistry" /* 10476 */;
import AssetRegistry7 from "AssetRegistry" /* 10477 */;
import AssetRegistry8 from "AssetRegistry" /* 10478 */;
import AssetRegistry9 from "AssetRegistry" /* 10479 */;
import AssetRegistry10 from "AssetRegistry" /* 10480 */;
import AssetRegistry11 from "AssetRegistry" /* 10481 */;
import AssetRegistry12 from "AssetRegistry" /* 10482 */;
import AssetRegistry13 from "AssetRegistry" /* 10483 */;
import AssetRegistry14 from "AssetRegistry" /* 10484 */;
import AssetRegistry15 from "AssetRegistry" /* 10485 */;
import AssetRegistry16 from "AssetRegistry" /* 10486 */;
import AssetRegistry17 from "AssetRegistry" /* 10487 */;
import AssetRegistry18 from "AssetRegistry" /* 10488 */;
import AssetRegistry19 from "AssetRegistry" /* 10489 */;
import AssetRegistry20 from "AssetRegistry" /* 10490 */;
import AssetRegistry21 from "AssetRegistry" /* 10491 */;
import AssetRegistry22 from "AssetRegistry" /* 10492 */;
import AssetRegistry23 from "AssetRegistry" /* 10493 */;
import AssetRegistry24 from "AssetRegistry" /* 10494 */;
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
