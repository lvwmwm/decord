// Module ID: 10659
// Function ID: 10660
// Name: GiftAnimationData
// Dependencies: [1392, 8724, 10660, 10661, 10662, 10663, 10664, 10665, 10666, 10667, 10668, 10669, 10670, 10671, 10672, 10673, 10674, 10675, 10676, 10677, 10678, 10679, 10680, 10681, 10682, 10683, 2]
// Exports: getGiftAnimationData, getLottieType

// Module 10659 (GiftAnimationData)
import PremiumConstants from "PremiumConstants" /* 1392 */;
import PremiumGiftingUtils from "PremiumGiftingUtils" /* 8724 */;
import AssetRegistry from "AssetRegistry" /* 10660 */;
import AssetRegistry2 from "AssetRegistry" /* 10661 */;
import AssetRegistry3 from "AssetRegistry" /* 10662 */;
import AssetRegistry4 from "AssetRegistry" /* 10663 */;
import AssetRegistry5 from "AssetRegistry" /* 10664 */;
import AssetRegistry6 from "AssetRegistry" /* 10665 */;
import AssetRegistry7 from "AssetRegistry" /* 10666 */;
import AssetRegistry8 from "AssetRegistry" /* 10667 */;
import AssetRegistry9 from "AssetRegistry" /* 10668 */;
import AssetRegistry10 from "AssetRegistry" /* 10669 */;
import AssetRegistry11 from "AssetRegistry" /* 10670 */;
import AssetRegistry12 from "AssetRegistry" /* 10671 */;
import AssetRegistry13 from "AssetRegistry" /* 10672 */;
import AssetRegistry14 from "AssetRegistry" /* 10673 */;
import AssetRegistry15 from "AssetRegistry" /* 10674 */;
import AssetRegistry16 from "AssetRegistry" /* 10675 */;
import AssetRegistry17 from "AssetRegistry" /* 10676 */;
import AssetRegistry18 from "AssetRegistry" /* 10677 */;
import AssetRegistry19 from "AssetRegistry" /* 10678 */;
import AssetRegistry20 from "AssetRegistry" /* 10679 */;
import AssetRegistry21 from "AssetRegistry" /* 10680 */;
import AssetRegistry22 from "AssetRegistry" /* 10681 */;
import AssetRegistry23 from "AssetRegistry" /* 10682 */;
import AssetRegistry24 from "AssetRegistry" /* 10683 */;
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
