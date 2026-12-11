// Module ID: 6042
// Function ID: 6043
// Name: PremiumPlanActionSheetHeader
// Dependencies: [19, 17, 1391, 6043, 21, 5242, 6044, 6045, 2180, 5789, 1091, 5958, 6046, 6047, 6048, 6049, 10150, 10149, 10242, 2]
// Exports: default

// Module 6042 (PremiumPlanActionSheetHeader)
import react_native from "react-native" /* 17 */;
import ConstantsIOS from "ConstantsIOS" /* 1091 */;
import PremiumUtils from "PremiumUtils" /* 2180 */;
import LinearGradientDefault from "LinearGradient" /* 5789 */;
import FastImageDefault from "FastImage" /* 5958 */;
import ColorConstants from "ColorConstants" /* 6043 */;
import react from "react" /* 19 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const PremiumUtilsDefault = PremiumUtils;

let closure_4;
let hasOwnProperty;
let items;
let metroImportAll;
let metroImportDefault;
let obj2;
const View = react_native.View;
({ PremiumTypes: closure_4, SubscriptionIntervalTypes: hasOwnProperty } = PremiumConstants);
const getPremiumGradientColor = ColorConstants.getPremiumGradientColor;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { header: { height: 112, justifyContent: "center", alignItems: "center" }, logoContainer: { position: "absolute", top: 16, left: 16 }, imgWumpus: { position: "absolute", height: 90 }, imgWumpusRight: obj2, imgWumpusBottom: { bottom: 0 }, discountPill: { marginTop: 10 } };
obj2 = { transform: items };
items = [{ scaleX: -1 }];
let closure_9 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/premium/native/PremiumPlanActionSheetHeader.tsx");

export default function PremiumPlanActionSheetHeader(arg0) {
  let discountOffer;
  let items1;
  let premiumType;
  let tier1Wumpus;
  let tmp13Result8;
  let tmp17Result;
  let tmp6Result;
  let trialOffer;
  ({ premiumType, trialOffer, discountOffer } = arg0);
  const tmp = closure_9();
  let tmp2 = null != trialOffer;
  if (tmp2) {
    const subscriptionTrial = trialOffer.subscriptionTrial;
    let skuId;
    if (subscriptionTrial != null) {
      skuId = subscriptionTrial.skuId;
    }
    const obj = PremiumUtilsDefault;
    tmp2 = skuId === obj.getSkuIdForPremiumType(premiumType);
  }
  PremiumUtils;
  let tmp10 = null != discountOffer;
  if (tmp10) {
    const discount = discountOffer.discount;
    let hasItem;
    if (discount != null) {
      const planIds = discount.planIds;
      hasItem = planIds.includes(tmp9);
    }
    tmp10 = hasItem;
  }
  const obj2 = { style: tmp.header, colors: getPremiumGradientColor(premiumType), start: ConstantsIOS.HorizontalGradient.START, end: ConstantsIOS.HorizontalGradient.END, accessible: true, accessibilityRole: "header", accessibilityLabel: tmp6Result.getPremiumTypeDisplayName(premiumType), children: null };
  const tmp14 = LinearGradientDefault;
  tmp6Result = PremiumUtils;
  if (TIER_0.TIER_0 === premiumType) {
    tmp17Result = tmp13(6044);
  } else {
    tmp17Result = null;
    if (TIER_0.TIER_1 !== premiumType) {
      if (TIER_0.TIER_2 === premiumType) {
        tmp17Result = tmp13(6045);
      }
    }
  }
  if (tmp17Result) {
    let tmp13Result6;
    const tmp13Result5 = FastImageDefault;
    const tmp17 = metroImportDefault;
    if (TIER_0.TIER_0 === premiumType) {
      tmp13Result6 = tmp13(6044);
    } else {
      tmp13Result6 = null;
      if (TIER_0.TIER_1 !== premiumType) {
        if (TIER_0.TIER_2 === premiumType) {
          tmp13Result6 = tmp13(6045);
        }
      }
    }
    const obj3 = { source: tmp13Result6 };
    tmp17Result = tmp17(tmp13Result5, obj3);
  }
  const items = [tmp17Result, , ];
  const obj4 = { style: tmp.logoContainer, children: items1 };
  const tmp13Result7 = FastImageDefault;
  const tmp20 = View;
  if (TIER_0.TIER_0 === premiumType) {
    tmp13Result8 = tmp13(6046);
  } else if (TIER_0.TIER_1 === premiumType) {
    tmp13Result8 = tmp13(6047);
  } else if (TIER_0.TIER_2 === premiumType) {
    tmp13Result8 = tmp13(6048);
  }
  items1 = [metroImportDefault(tmp13Result7, { source: tmp13Result8, resizeMode: "contain" }), , ];
  let tmp21Result = null;
  if (tmp2) {
    const obj5 = { style: tmp.discountPill, trialOffer, premiumType, useWhiteBackground: true, hideTrialCountdown: true };
    tmp21Result = tmp21(tmp6(6049).PremiumPill, obj5);
  }
  items1[1] = tmp21Result;
  let tmp21Result2 = null;
  if (tmp10) {
    const obj6 = { style: tmp.discountPill, discountOffer, premiumType, shouldShowDiscountUpsell: true, useWhiteBackground: true };
    tmp21Result2 = tmp21(tmp6(6049).PremiumPill, obj6);
  }
  items1[2] = tmp21Result2;
  items[1] = metroImportAll(tmp20, obj4);
  const PremiumImage = tmp6(10150).PremiumImage;
  if (TIER_0.TIER_0 === premiumType) {
    tier1Wumpus = tmp6(10149).PremiumImages.tier0Wumpus;
  } else if (TIER_0.TIER_1 === premiumType) {
    tier1Wumpus = tmp6(10149).PremiumImages.tier1Wumpus;
  } else if (TIER_0.TIER_2 === premiumType) {
    tier1Wumpus = tmp13(10242);
  }
  const obj7 = { image: tier1Wumpus, style: null, resizeMode: "contain" };
  const items2 = [tmp.imgWumpus, ];
  if (TIER_0.TIER_0 !== premiumType) {
    let imgWumpusBottom;
    if (TIER_0.TIER_1 !== premiumType) {
      if (TIER_0.TIER_2 === premiumType) {
        imgWumpusBottom = tmp.imgWumpusRight;
      }
    }
    items2[1] = imgWumpusBottom;
    obj7.style = items2;
    items[2] = metroImportDefault(PremiumImage, obj7);
    obj2.children = items;
    return metroImportAll(tmp14, obj2);
  }
  imgWumpusBottom = tmp.imgWumpusBottom;
};
