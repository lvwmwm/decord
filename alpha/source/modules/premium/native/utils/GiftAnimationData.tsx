// Module ID: 10574
// Function ID: 10575
// Name: GiftAnimationData
// Dependencies: [1391, 8643, 10575, 10576, 10577, 10578, 10579, 10580, 10581, 10582, 10583, 10584, 10585, 10586, 10587, 10588, 10589, 10590, 10591, 10592, 10593, 10594, 10595, 10596, 10597, 10598, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10574 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1391 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8643 */;
import AssetRegistry from "AssetRegistry" /* 10575 */;
import AssetRegistry2 from "AssetRegistry" /* 10576 */;
import AssetRegistry3 from "AssetRegistry" /* 10577 */;
import AssetRegistry4 from "AssetRegistry" /* 10578 */;
import AssetRegistry5 from "AssetRegistry" /* 10579 */;
import AssetRegistry6 from "AssetRegistry" /* 10580 */;
import AssetRegistry7 from "AssetRegistry" /* 10581 */;
import AssetRegistry8 from "AssetRegistry" /* 10582 */;
import AssetRegistry9 from "AssetRegistry" /* 10583 */;
import AssetRegistry10 from "AssetRegistry" /* 10584 */;
import AssetRegistry11 from "AssetRegistry" /* 10585 */;
import AssetRegistry12 from "AssetRegistry" /* 10586 */;
import AssetRegistry13 from "AssetRegistry" /* 10587 */;
import AssetRegistry14 from "AssetRegistry" /* 10588 */;
import AssetRegistry15 from "AssetRegistry" /* 10589 */;
import AssetRegistry16 from "AssetRegistry" /* 10590 */;
import AssetRegistry17 from "AssetRegistry" /* 10591 */;
import AssetRegistry18 from "AssetRegistry" /* 10592 */;
import AssetRegistry19 from "AssetRegistry" /* 10593 */;
import AssetRegistry20 from "AssetRegistry" /* 10594 */;
import AssetRegistry21 from "AssetRegistry" /* 10595 */;
import AssetRegistry22 from "AssetRegistry" /* 10596 */;
import AssetRegistry23 from "AssetRegistry" /* 10597 */;
import AssetRegistry24 from "AssetRegistry" /* 10598 */;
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
