// Module ID: 10286
// Function ID: 10287
// Name: PremiumActivatedAlert
// Dependencies: [19, 17, 1071, 21, 5242, 6103, 2180, 10149, 10287, 8628, 10288, 5249, 10289, 10290, 1113, 6050, 5794, 10150, 5958, 10291, 10292, 1188, 2]
// Exports: default

// Module 10286 (PremiumActivatedAlert)
import Constants from "Constants" /* 1071 */;
import PremiumUtils from "PremiumUtils" /* 2180 */;
import AlertDefault from "Alert" /* 5794 */;
import FastImageDefault from "FastImage" /* 5958 */;
import useThemeDefault from "useTheme" /* 6050 */;
import LegacyTokens from "LegacyTokens" /* 6103 */;
import AssetRegistryDefault from "AssetRegistry" /* 10291 */;
import ShineAnimationDefault from "ShineAnimation" /* 10292 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let StyleSheet;
let c3;
let hasOwnProperty;
let metroRequire;
let obj2;
let obj3;
let tmp7;
const intl5 = tmp7(1113);
const native = tmp7(1188);
const shared = tmp7(5249);
const PremiumImages4 = tmp7(10149);
const PremiumImage4 = tmp7(10150);
({ View: c3, StyleSheet } = react_native);
const SubscriptionStatusTypes = Constants.SubscriptionStatusTypes;
({ jsx: hasOwnProperty, jsxs: metroRequire } = Fragment);
let createStyles = createStyles_mod;
let obj = { alert: { overflow: "hidden", paddingBottom: 24 }, header: { alignSelf: "stretch", margin: -16, padding: 16, height: 100, position: "relative" }, headerBackground: obj2, headerImage: { position: "absolute", left: "50%" }, body: { paddingHorizontal: 16, marginTop: 40, maxWidth: 300, alignSelf: "center", alignItems: "center" }, logoPlusPremiumGuild: { marginTop: 3, width: 101, height: 19 }, description: obj3 };
obj2 = { width: undefined, height: 100 };
createStyles = createStyles.createStyles;
const merged = Object.assign(StyleSheet.absoluteFillObject);
obj3 = { fontSize: 14, lineHeight: 16, textAlign: "center", marginTop: 20, color: LegacyTokens.DARK_PRIMARY_300_LIGHT_PRIMARY_400 };
let closure_7 = createStyles(obj);
createStyles = createStyles_mod;
let closure_8 = createStyles.createStyles((arg0) => {
  if (PremiumUtils.Branding.TIER_0 === arg0) {
    return { headerImage: { marginLeft: -27, width: 88, top: 18 } };
  } else if (PremiumUtils.Branding.TIER_1 === arg0) {
    return { headerImage: { marginLeft: -27, width: 87, top: 18 } };
  } else if (PremiumUtils.Branding.BUNDLE === arg0) {
    return { headerImage: { marginLeft: -29.5, width: 91, top: 18 } };
  } else if (PremiumUtils.Branding.TIER_2 === arg0) {
    return { headerImage: { marginLeft: -58, width: 122, height: 90, top: 18 } };
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === arg0) {
    return { headerImage: { marginLeft: -54, width: 140, top: 18 } };
  }
});
createStyles = createStyles_mod;
let closure_9 = createStyles.createStyles((arg0) => {
  if (PremiumUtils.Branding.BUNDLE === arg0) {
    return { animation: { borderRadius: 6 } };
  } else {
    if (PremiumUtils.Branding.TIER_0 !== arg0) {
      if (PremiumUtils.Branding.TIER_1 !== arg0) {
        if (PremiumUtils.Branding.TIER_2 !== arg0) {
          if (PremiumUtils.Branding.PREMIUM_GUILD === arg0) {
            return { animation: { borderRadius: 9 } };
          }
        }
      }
    }
    return { animation: { borderRadius: 5 } };
  }
});
const result = size.fileFinishedImporting("modules/premium/native/PremiumActivatedAlert.tsx");

export default function PremiumActivatedAlert(subscription) {
  let boostActivated;
  let boostHands;
  let boostHeaderBackground;
  let intl;
  let items;
  let items1;
  let obj16;
  let tier1Logo;
  let tmp7Result8;
  let tmp9;
  subscription = subscription.subscription;
  const onClose = subscription.onClose;
  const tmp = closure_7();
  let renewalMutations = subscription;
  if (null != subscription.renewalMutations) {
    const _Object = Object;
    renewalMutations = subscription;
    if (0 !== Object.keys(subscription.renewalMutations).length) {
      renewalMutations = subscription;
      if (subscription.renewalMutations.paymentGatewayPlanId !== subscription.paymentGatewayPlanId) {
        renewalMutations = subscription;
        if (subscription.status !== SubscriptionStatusTypes.CANCELED) {
          renewalMutations = subscription.renewalMutations;
        }
      }
    }
  }
  const tmp6 = useThemeDefault();
  const obj = PremiumUtils;
  const premiumBranding = obj.getPremiumBranding(renewalMutations);
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    tmp9 = { logo: { width: 82, height: 44 } };
    const obj2 = { logo: { width: 82, height: 44 } };
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    tmp9 = { logo: { width: 82, height: 32 } };
    const obj3 = { logo: { width: 82, height: 32 } };
  } else {
    if (PremiumUtils.Branding.BUNDLE !== premiumBranding) {
      if (PremiumUtils.Branding.TIER_2 !== premiumBranding) {
        if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
          tmp9 = { logo: { width: 82, height: 18 } };
          const obj4 = { logo: { width: 82, height: 18 } };
        }
      }
    }
    tmp9 = { logo: { width: 79, height: 32 } };
    const obj5 = { logo: { width: 79, height: 32 } };
  }
  const tmp10 = closure_8(premiumBranding);
  const obj6 = { onClose, confirmText: intl.string(intl5.t.TkTvBz), style: tmp.alert, children: null };
  const tmp11 = closure_9(premiumBranding);
  const tmp4Result = AlertDefault;
  intl = intl5.intl;
  const obj7 = { style: tmp.header, children: items };
  const PremiumImage = PremiumImage4.PremiumImage;
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.tier0HeaderBackground;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.tier1HeaderBackground;
  } else if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.tier2HeaderBackground;
  } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
    boostHeaderBackground = tmp4(10287);
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
    boostHeaderBackground = PremiumImages4.PremiumImages.boostHeaderBackground;
  }
  items = [, , , ];
  const obj8 = { image: boostHeaderBackground, style: tmp.headerBackground };
  items[0] = hasOwnProperty(PremiumImage, obj8);
  const PremiumImage2 = PremiumImage4.PremiumImage;
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    tier1Logo = PremiumImages4.PremiumImages.tier0Logo;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    tier1Logo = PremiumImages4.PremiumImages.tier1Logo;
  } else {
    if (PremiumUtils.Branding.BUNDLE !== premiumBranding) {
      if (PremiumUtils.Branding.TIER_2 !== premiumBranding) {
        if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
          tier1Logo = tmp4(10288);
        }
      }
    }
    tier1Logo = tmp4(8628);
  }
  const obj9 = { image: tier1Logo, style: tmp9.logo };
  items[1] = hasOwnProperty(PremiumImage2, obj9);
  let tmp15Result = null;
  if (premiumBranding === PremiumUtils.Branding.BUNDLE) {
    const obj10 = { source: AssetRegistryDefault, style: tmp.logoPlusPremiumGuild };
    const tmp4Result4 = FastImageDefault;
    tmp15Result = tmp15(tmp4Result4, obj10);
  }
  items[2] = tmp15Result;
  const PremiumImage3 = PremiumImage4.PremiumImage;
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.tier0Wumpus;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.tier1Wumpus;
  } else if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.tier2Wumpus;
  } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.bundleBanner;
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
    boostHands = PremiumImages4.PremiumImages.boostHands;
  }
  const obj11 = { image: boostHands, style: items1 };
  items1 = [tmp10.headerImage, tmp.headerImage];
  items[3] = hasOwnProperty(PremiumImage3, obj11);
  const items2 = [metroRequire(_false, obj7), ];
  const obj12 = { style: tmp.body, children: null };
  const tmp4Result5 = ShineAnimationDefault;
  if (PremiumUtils.Branding.TIER_0 === premiumBranding) {
    const tmp7Result = shared;
    const isThemeDarkResult = tmp7Result.isThemeDark(tmp6);
    const PremiumImages3 = PremiumImages4.PremiumImages;
    boostActivated = isThemeDarkResult ? PremiumImages3.tier0ActivatedDark : PremiumImages3.tier0ActivatedLight;
  } else if (PremiumUtils.Branding.TIER_1 === premiumBranding) {
    let tmp4Result6;
    const tmp7Result5 = shared;
    if (tmp7Result5.isThemeDark(tmp6)) {
      tmp4Result6 = tmp4(10289);
    } else {
      tmp4Result6 = tmp4(10290);
    }
    boostActivated = tmp4Result6;
  } else if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
    const tmp7Result6 = shared;
    const isThemeDarkResult1 = tmp7Result6.isThemeDark(tmp6);
    const PremiumImages2 = PremiumImages4.PremiumImages;
    boostActivated = isThemeDarkResult1 ? PremiumImages2.tier2ActivatedDark : PremiumImages2.tier2ActivatedLight;
  } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
    const tmp7Result7 = shared;
    const isThemeDarkResult2 = tmp7Result7.isThemeDark(tmp6);
    const PremiumImages = PremiumImages4.PremiumImages;
    boostActivated = isThemeDarkResult2 ? PremiumImages.bundleActivatedDark : PremiumImages.bundleActivatedLight;
  } else if (PremiumUtils.Branding.PREMIUM_GUILD === premiumBranding) {
    boostActivated = PremiumImages4.PremiumImages.boostActivated;
  }
  const items3 = [, ];
  const obj13 = { image: boostActivated, style: tmp11.animation };
  items3[0] = hasOwnProperty(tmp4Result5, obj13);
  const obj14 = { style: tmp.description, children: null };
  const LegacyText = native.LegacyText;
  if (PremiumUtils.Branding.TIER_0 !== premiumBranding) {
    let stringResult;
    if (PremiumUtils.Branding.TIER_1 !== premiumBranding) {
      if (PremiumUtils.Branding.TIER_2 === premiumBranding) {
        const intl3 = intl5.intl;
        stringResult = intl3.string(intl5.t.aTUr3Z);
      } else if (PremiumUtils.Branding.BUNDLE === premiumBranding) {
        const intl2 = intl5.intl;
        const format = intl2.format;
        const obj15 = { planName: tmp7Result8.getExternalPlanDisplayName(obj16) };
        const YJUUH3 = intl5.t.YJUUH3;
        obj16 = { planId: null, additionalPlans: null };
        ({ planId: obj21.planId, additionalPlans: obj21.additionalPlans } = renewalMutations);
        tmp7Result8 = PremiumUtils;
        stringResult = format(YJUUH3, obj15);
      }
    }
    obj14.children = stringResult;
    items3[1] = hasOwnProperty(LegacyText, obj14);
    obj12.children = items3;
    items2[1] = metroRequire(_false, obj12);
    obj6.children = items2;
    return metroRequire(tmp4Result, obj6);
  }
  const intl4 = intl5.intl;
  stringResult = intl4.string(intl5.t.knvOVz);
};
