// Module ID: 10508
// Function ID: 10509
// Name: GiftAnimationData
// Dependencies: [1391, 8575, 10509, 10510, 10511, 10512, 10513, 10514, 10515, 10516, 10517, 10518, 10519, 10520, 10521, 10522, 10523, 10524, 10525, 10526, 10527, 10528, 10529, 10530, 10531, 10532, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10508 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8575 */;
import AssetRegistry from "AssetRegistry" /* 10509 */;
import AssetRegistry2 from "AssetRegistry" /* 10510 */;
import AssetRegistry3 from "AssetRegistry" /* 10511 */;
import AssetRegistry4 from "AssetRegistry" /* 10512 */;
import AssetRegistry5 from "AssetRegistry" /* 10513 */;
import AssetRegistry6 from "AssetRegistry" /* 10514 */;
import AssetRegistry7 from "AssetRegistry" /* 10515 */;
import AssetRegistry8 from "AssetRegistry" /* 10516 */;
import AssetRegistry9 from "AssetRegistry" /* 10517 */;
import AssetRegistry10 from "AssetRegistry" /* 10518 */;
import AssetRegistry11 from "AssetRegistry" /* 10519 */;
import AssetRegistry12 from "AssetRegistry" /* 10520 */;
import AssetRegistry13 from "AssetRegistry" /* 10521 */;
import AssetRegistry14 from "AssetRegistry" /* 10522 */;
import AssetRegistry15 from "AssetRegistry" /* 10523 */;
import AssetRegistry16 from "AssetRegistry" /* 10524 */;
import AssetRegistry17 from "AssetRegistry" /* 10525 */;
import AssetRegistry18 from "AssetRegistry" /* 10526 */;
import AssetRegistry19 from "AssetRegistry" /* 10527 */;
import AssetRegistry20 from "AssetRegistry" /* 10528 */;
import AssetRegistry21 from "AssetRegistry" /* 10529 */;
import AssetRegistry22 from "AssetRegistry" /* 10530 */;
import AssetRegistry23 from "AssetRegistry" /* 10531 */;
import AssetRegistry24 from "AssetRegistry" /* 10532 */;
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
