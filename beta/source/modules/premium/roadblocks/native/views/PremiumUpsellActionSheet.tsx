// Module ID: 10225
// Function ID: 10226
// Name: PremiumUpsellActionSheet
// Dependencies: [19, 17, 5397, 1194, 5592, 5765, 1392, 1394, 1071, 5695, 10226, 21, 5396, 575, 5914, 2183, 10227, 6769, 6740, 10189, 3069, 1114, 10228, 10232, 5832, 10224, 10236, 10277, 10281, 1091, 10284, 10288, 6119, 5950, 504, 7832, 10188, 6216, 8798, 10289, 1259, 10269, 5989, 7874, 10291, 5923, 5937, 8788, 2]
// Exports: default

// Module 10225 (PremiumUpsellActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import StreamSettingsConstants from "StreamSettingsConstants" /* 5695 */;
import ActionSheetActionCreatorsDefault from "ActionSheetActionCreators" /* 5832 */;
import LinearGradientDefault from "LinearGradient" /* 5950 */;
import ChatInputUtils from "ChatInputUtils" /* 5989 */;
import FastImageDefault from "FastImage" /* 6119 */;
import openPremiumUpsellActionSheet from "openPremiumUpsellActionSheet" /* 10224 */;
import ScheduledMessagesConstants from "ScheduledMessagesConstants" /* 10226 */;
import react from "react" /* 19 */;
import AccessibilityStore from "AccessibilityStore" /* 5397 */;
import ThemeStore from "ThemeStore" /* 1194 */;
import RTCConnectionStore from "RTCConnectionStore" /* 5592 */;
import SelectedGuildStore from "SelectedGuildStore" /* 5765 */;
import UserStore from "UserStore" /* 1392 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5396 */;
import size from "module_2" /* 2 */;

let guildId;

let c10;
let closure_12;
let closure_14;
let closure_15;
let closure_18;
let closure_19;
let closure_20;
let map1;
let obj2;
let obj3;
let obj4;
let obj5;
let obj6;
let obj7;
let unpackModuleId;
function PremiumUpsellImage(arg0) {
  let ImageComponent;
  let style;
  let tmp6;
  ({ ImageComponent, style } = arg0);
  if (null != ImageComponent) {
    const obj2 = { resizeMode: "contain", style, accessible: false };
    tmp6 = closure_18(ImageComponent, obj2);
  } else {
    const obj = { source: tmp, resizeMode: "contain", style, enableAnimation: !tmp2, accessible: false };
    tmp6 = closure_18(FastImageDefault, obj);
  }
  return tmp6;
}
function PremiumUpsellHero(arg0) {
  let items;
  let items1;
  let obj5;
  let obj9;
  let pageConfig;
  let styles;
  let tmp;
  let tmp9;
  let useReducedMotion;
  ({ pageConfig, styles, useReducedMotion } = arg0);
  if (null != pageConfig.illustration) {
    const obj2 = { style: styles.hero, children: pageConfig.illustration };
    tmp = closure_18(View, obj2);
  } else if (null != pageConfig.image) {
    let tmp4;
    if (null != pageConfig.imageGradientBackground) {
      const obj3 = { style: styles.imageGradientBackgroundContainer, children: closure_18(tmp9, obj5) };
      obj5 = { colors: pageConfig.imageGradientBackground.colors, start: pageConfig.imageGradientBackground.start, end: pageConfig.imageGradientBackground.end, style: styles.imageGradientBackground, children: closure_18(PremiumUpsellImage, obj9) };
      obj9 = { image: null, ImageComponent: null, style: items, useReducedMotion };
      ({ image: obj4.image, ImageComponent: obj4.ImageComponent } = pageConfig);
      items = [, , ];
      ({ hero: arr2[0], image: arr2[1], imageInGradientBackground: arr2[2] } = styles);
      tmp9 = LinearGradientDefault;
      tmp4 = closure_18(View, obj3);
    } else {
      const obj = { image: null, ImageComponent: null, style: items1, useReducedMotion };
      ({ image: obj.image, ImageComponent: obj.ImageComponent } = pageConfig);
      items1 = [, ];
      ({ hero: arr[0], image: arr[1] } = styles);
      tmp4 = closure_18(PremiumUpsellImage, obj);
    }
    tmp = tmp4;
  } else {
    tmp = null;
  }
  return tmp;
}
const View = react_native.View;
({ PremiumSubscriptionSKUs: c10, PremiumTypes: unpackModuleId, PremiumUpsellTypes: closure_12 } = PremiumConstants);
({ AnalyticEvents: map1, AnalyticsPages: closure_14, ThemeTypes: closure_15 } = Constants);
const ApplicationStreamFPS = StreamSettingsConstants.ApplicationStreamFPS;
const premiumMax = ScheduledMessagesConstants.MAX_SCHEDULED_MESSAGES_PER_USER;
({ jsx: closure_18, Fragment: closure_19, jsxs: closure_20 } = Fragment);
let createStyles = createStyles_mod;
let obj = { hero: obj2, image: { width: 240, height: 144 }, text: { alignSelf: "center", textAlign: "center" }, betaTag: { marginLeft: 0 }, description: obj3, textContainer: obj4, buttonContainer: obj5, imageGradientBackgroundContainer: { display: "flex", width: "100%", justifyContent: "center", alignItems: "center" }, imageGradientBackground: obj6, imageInGradientBackground: obj7 };
obj2 = { alignSelf: "center", marginTop: nativeDefault.space.PX_16 };
createStyles = createStyles.createStyles;
obj3 = { marginHorizontal: nativeDefault.space.PX_16 };
obj4 = { marginTop: nativeDefault.space.PX_24, marginHorizontal: nativeDefault.space.PX_8, alignItems: "center", gap: nativeDefault.space.PX_8 };
obj5 = { marginTop: nativeDefault.space.PX_32, gap: nativeDefault.space.PX_8 };
obj6 = { width: "100%", marginHorizontal: nativeDefault.space.PX_16, borderRadius: nativeDefault.space.PX_12 };
obj7 = { marginTop: nativeDefault.space.PX_32, marginBottom: nativeDefault.space.PX_32 };
let closure_21 = createStyles(obj);
let result = size.fileFinishedImporting("modules/premium/roadblocks/native/views/PremiumUpsellActionSheet.tsx");

export default function PremiumUpsellActionSheet(analyticsLocations) {
  let currentUser;
  let featureName;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl18;
  let intl2;
  let intl3;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let items3;
  let items7;
  let items8;
  let items9;
  let legacyProps;
  let obj13;
  let obj14;
  let obj15;
  let obj17;
  let obj18;
  let obj29;
  let obj9;
  let primaryCtaVariant;
  let theme;
  let tmp2Result26;
  let tmp38;
  let useReducedMotion;
  ({ featureName, legacyProps } = analyticsLocations);
  let analyticsLocations1 = analyticsLocations.analyticsLocations;
  if (analyticsLocations1 === undefined) {
    analyticsLocations1 = [];
  }
  analyticsLocations = undefined;
  let useTier0UpsellContent;
  let onViewAllPerks;
  let closure_4;
  const tmp = closure_21();
  const tmp2 = legacyProps;
  const tmp3 = useTier0UpsellContent;
  let obj = legacyProps(useTier0UpsellContent[34]);
  const items = [UserStore];
  const tmp5 = analyticsLocations;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  analyticsLocations = analyticsLocations(useTier0UpsellContent[35])(analyticsLocations1).analyticsLocations;
  let initialUpsellKey;
  const usePremiumUpsellConfig = legacyProps(useTier0UpsellContent[36]).usePremiumUpsellConfig;
  legacyProps(useTier0UpsellContent[36]);
  const tmp7 = analyticsLocations1;
  if (legacyProps != null) {
    initialUpsellKey = legacyProps.initialUpsellKey;
  }
  if (initialUpsellKey == null) {
    const tmp2Result = tmp2(tmp3[31]);
    initialUpsellKey = tmp2Result.getUpsellType(featureName);
  }
  const premiumUpsellConfig = usePremiumUpsellConfig(initialUpsellKey, analyticsLocations);
  useTier0UpsellContent = premiumUpsellConfig.useTier0UpsellContent;
  onViewAllPerks = premiumUpsellConfig.onViewAllPerks;
  const tmp2Result15 = tmp2(tmp3[37]);
  const premiumTrialOffer = tmp2Result15.usePremiumTrialOffer();
  tmp2(tmp3[38]);
  let mobileRoadblockButtonText = null;
  if (!useTier0UpsellContent) {
    let obj2 = { subscriptionTier: TIER_2.TIER_2, trialOffer: premiumTrialOffer, discountOffer: tmp12 };
    const tmp2Result17 = tmp2(tmp3[39]);
    mobileRoadblockButtonText = tmp2Result17.getMobileRoadblockButtonText(obj2);
  }
  const items1 = [ThemeStore];
  const tmp2Result18 = tmp2(tmp3[34]);
  const stateFromStores1 = tmp2Result18.useStateFromStores(items1, () => theme.theme);
  const items2 = [SelectedGuildStore];
  const tmp2Result19 = tmp2(tmp3[34]);
  const stateFromStores2 = tmp2Result19.useStateFromStores(items2, () => guildId.getGuildId());
  const tmp18 = useTier0UpsellContent ? closure_11.TIER_0 : closure_11.TIER_2;
  const tmp2Result20 = tmp2(tmp3[14]);
  const token = tmp2Result20.useToken(tmp5(tmp3[13]).colors.EXPRESSIVE_GRADIENT_NITRO_GREEN_START);
  let str = "dark";
  const tmp2Result21 = tmp2(tmp3[14]);
  const token1 = tmp2Result21.useToken(tmp5(tmp3[13]).colors.EXPRESSIVE_GRADIENT_NITRO_GREEN_END);
  if (stateFromStores1 === constants4.LIGHT) {
    str = "light";
  }
  const tmp2Result22 = tmp2(tmp3[15]);
  const premiumTypeDisplayName = tmp2Result22.getPremiumTypeDisplayName(tmp18);
  let effectiveUploadLimit;
  if (featureName === tmp2(tmp3[16]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE) {
    const getEffectiveUploadLimit = tmp2(tmp3[17]).getEffectiveUploadLimit;
    tmp2(tmp3[17]);
    const tmp2Result24 = tmp2(tmp3[18]);
    effectiveUploadLimit = getEffectiveUploadLimit(tmp2Result24.maxFileSize(stateFromStores2));
  }
  let hasEclairUploadLimitResult = featureName === tmp2(tmp3[16]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE;
  if (hasEclairUploadLimitResult) {
    const tmp2Result25 = tmp2(tmp3[19]);
    hasEclairUploadLimitResult = tmp2Result25.hasEclairUploadLimit(stateFromStores, "PremiumUpsellActionSheet");
  }
  let v4Dgqx4;
  if (hasEclairUploadLimitResult) {
    v4Dgqx4 = tmp5(tmp3[20])["4Dgqx4"];
  }
  const obj3 = {};
  const obj4 = { title: intl.string(tmp2(tmp3[21]).t.jGDYF0), description: intl2.formatToPlainString(tmp2(tmp3[21]).t["fc+8uy"], { nitroTierName: premiumTypeDisplayName }), analyticsPage: constants3.PREMIUM_UPSELL_SOUNDBOARD_EVERYWHERE, upsellType: constants.SOUNDBOARD_EVERYWHERE_UPSELL, image: { uri: "https://cdn.discordapp.com/assets/premium/roadblocks/soundboard_" + str + ".png" } };
  const SOUNDBOARD_EVERYWHERE = tmp2(tmp3[16]).EntitlementFeatureNames.SOUNDBOARD_EVERYWHERE;
  intl = tmp2(tmp3[21]).intl;
  intl2 = tmp2(tmp3[21]).intl;
  obj3[SOUNDBOARD_EVERYWHERE] = obj4;
  const obj6 = { title: intl3.string(tmp2(tmp3[21]).t.zY5PPb), description: intl4.formatToPlainString(tmp2(tmp3[21]).t["uukIF/"], { nitroTierName: premiumTypeDisplayName }), analyticsPage: constants3.PREMIUM_UPSELL_EMOJI_EVERYWHERE, upsellType: constants.EMOJI_EVERYWHERE_UPSELL, illustration: closure_18(tmp2(tmp3[22]).ReactionsSpotIllustration, { width: 198, height: 132, accessible: false }) };
  ({ uri: "https://cdn.discordapp.com/assets/premium/roadblocks/soundboard_" + str + ".png" });
  const EMOJIS_EVERYWHERE = tmp2(tmp3[16]).EntitlementFeatureNames.EMOJIS_EVERYWHERE;
  intl3 = tmp2(tmp3[21]).intl;
  intl4 = tmp2(tmp3[21]).intl;
  obj3[EMOJIS_EVERYWHERE] = obj6;
  const obj7 = { title: intl5.string(tmp2(tmp3[21]).t.Eukdgl), description: intl6.string(tmp2(tmp3[21]).t.sMmd7s), analyticsPage: constants3.PREMIUM_UPSELL_STICKERS_EVERYWHERE, upsellType: constants.STICKERS_EVERYWHERE_UPSELL, illustration: closure_18(tmp2(tmp3[23]).StickersSpotIllustration, { width: 235, height: 132, accessible: false }) };
  const STICKERS_EVERYWHERE = tmp2(tmp3[16]).EntitlementFeatureNames.STICKERS_EVERYWHERE;
  intl5 = tmp2(tmp3[21]).intl;
  intl6 = tmp2(tmp3[21]).intl;
  obj3[STICKERS_EVERYWHERE] = obj7;
  const obj8 = { title: intl7.string(tmp2(tmp3[21]).t["G+pngo"]), description: closure_18(closure_19, obj9), analyticsPage: constants3.PREMIUM_UPSELL_FILE_UPLOAD, upsellType: constants.LARGER_FILE_UPLOAD_UPSELL, image: { uri: "https://cdn.discordapp.com/assets/premium/roadblocks/file_upload_" + str + "_v2.png" } };
  const INCREASED_FILE_UPLOAD_SIZE = tmp2(tmp3[16]).EntitlementFeatureNames.INCREASED_FILE_UPLOAD_SIZE;
  intl7 = tmp2(tmp3[21]).intl;
  obj9 = { children: tmp2Result26.fileUploadLimitRoadblockDescription({ guildId: stateFromStores2, maxSize: effectiveUploadLimit, message: v4Dgqx4 }) };
  obj3[INCREASED_FILE_UPLOAD_SIZE] = obj8;
  tmp2Result26 = tmp2(tmp3[18]);
  const obj11 = { title: intl8.string(tmp2(tmp3[21]).t.SI7R9I), description: intl9.formatToPlainString(tmp2(tmp3[21]).t.uGkSY2, { nitroTierName: premiumTypeDisplayName }), analyticsPage: constants3.PREMIUM_UPSELL_ANIMATED_EMOJI, upsellType: constants.ANIMATED_EMOJI_UPSELL, illustration: closure_18(tmp2(tmp3[22]).ReactionsSpotIllustration, { width: 198, height: 132, accessible: false }) };
  ({ uri: "https://cdn.discordapp.com/assets/premium/roadblocks/file_upload_" + str + "_v2.png" });
  const ANIMATED_EMOJIS = tmp2(tmp3[16]).EntitlementFeatureNames.ANIMATED_EMOJIS;
  intl8 = tmp2(tmp3[21]).intl;
  intl9 = tmp2(tmp3[21]).intl;
  obj3[ANIMATED_EMOJIS] = obj11;
  const obj12 = { title: intl10.formatToPlainString(tmp2(tmp3[21]).t.GNoaxo, obj13), showBetaBadge: true, description: closure_18(closure_19, obj14), analyticsPage: constants3.PREMIUM_UPSELL_SCHEDULED_MESSAGES, upsellType: constants.SCHEDULED_MESSAGES_MODAL_UPSELL, illustration: closure_18(tmp2(tmp3[27]).NitroScheduleMessageSpotIllustration, { width: 198, height: 132, accessible: false }) };
  const SCHEDULED_MESSAGES = tmp2(tmp3[16]).EntitlementFeatureNames.SCHEDULED_MESSAGES;
  intl10 = tmp2(tmp3[21]).intl;
  obj13 = { premiumMax };
  obj14 = { children: intl11.format(tmp2(tmp3[21]).t["1kFyto"], obj15) };
  intl11 = tmp2(tmp3[21]).intl;
  obj15 = {
    premiumMax,
    onClick() {
      const obj = analyticsLocations(useTier0UpsellContent[24]);
      obj.hideActionSheet(legacyProps(useTier0UpsellContent[25]).PREMIUM_UPSELL_ACTION_SHEET_KEY);
      const obj2 = legacyProps(useTier0UpsellContent[26]);
      const result = obj2.showScheduledMessagesModal();
    }
  };
  obj3[SCHEDULED_MESSAGES] = obj12;
  const obj16 = { title: intl12.string(tmp2(tmp3[21]).t.ETZQx5), description: intl13.formatToPlainString(tmp2(tmp3[21]).t["4nlpei"], obj17), analyticsPage: constants3.PREMIUM_UPSELL_STREAM_HIGH_QUALITY, upsellType: constants.STREAM_QUALITY_UPSELL, ImageComponent: tmp2(tmp3[28]).WhatYouLoseHdVideoImage, imageGradientBackground: obj18 };
  const STREAM_HIGH_QUALITY = tmp2(tmp3[16]).EntitlementFeatureNames.STREAM_HIGH_QUALITY;
  intl12 = tmp2(tmp3[21]).intl;
  intl13 = tmp2(tmp3[21]).intl;
  obj17 = { fps: ApplicationStreamFPS.FPS_60 };
  obj18 = { colors: items3, start: tmp2(tmp3[29]).HorizontalGradient.START, end: tmp2(tmp3[29]).HorizontalGradient.END };
  items3 = [token, token1];
  obj3[STREAM_HIGH_QUALITY] = obj16;
  const obj19 = { title: intl14.string(tmp2(tmp3[21]).t.rTY76D), description: intl15.string(tmp2(tmp3[21]).t["2LCxoj"]), analyticsPage: constants3.PREMIUM_UPSELL_PROFILE_CUSTOMIZATION, upsellType: constants.CUSTOM_PROFILE_UPSELL, illustration: closure_18(tmp2(tmp3[30]).ProfileEffectsAbstractUI, { accessible: false }), primaryCtaVariant: "experimental_premium-primary", hideSecondaryCta: true };
  const PROFILE_PREMIUM_FEATURES = tmp2(tmp3[16]).EntitlementFeatureNames.PROFILE_PREMIUM_FEATURES;
  intl14 = tmp2(tmp3[21]).intl;
  intl15 = tmp2(tmp3[21]).intl;
  obj3[PROFILE_PREMIUM_FEATURES] = obj19;
  closure_4 = tmp27;
  const items4 = [AccessibilityStore];
  const items5 = [obj3[featureName], analyticsLocations, useTier0UpsellContent, legacyProps];
  const tmp2Result27 = tmp2(tmp3[34]);
  const stateFromStores3 = tmp2Result27.useStateFromStores(items4, () => useReducedMotion.useReducedMotion);
  const effect = onViewAllPerks.useEffect(() => {
    let analyticsPage;
    let obj2;
    let upsellType;
    let analyticsProperties;
    const track = AnalyticsUtilsDefault.track;
    const PREMIUM_UPSELL_VIEWED = map1.PREMIUM_UPSELL_VIEWED;
    AnalyticsUtilsDefault;
    if (legacyProps != null) {
      analyticsProperties = legacyProps.analyticsProperties;
    }
    const obj = { type: upsellType, location: { page: analyticsPage }, location_stack: analyticsLocations, sku_id: obj2.castPremiumSubscriptionAsSkuId(useTier0UpsellContent ? c10.TIER_0 : c10.TIER_2), voice_guild_id: guildId };
    const merged = Object.assign(analyticsProperties);
    upsellType = undefined;
    if (closure_4 != null) {
      upsellType = tmp5.upsellType;
    }
    analyticsPage = undefined;
    if (closure_4 != null) {
      analyticsPage = tmp5.analyticsPage;
    }
    obj2 = PremiumUtils;
    guildId = RTCConnectionStore.getGuildId();
    if (guildId == null) {
      guildId = null;
    }
    track(PREMIUM_UPSELL_VIEWED, obj);
  }, items5);
  const tmp30 = tmp5(tmp3[41])(useTier0UpsellContent, onViewAllPerks, obj3[featureName].analyticsPage, undefined, tmp7);
  const loading = tmp30.loading;
  [][0] = onViewAllPerks;
  const onPress = tmp30.onPress;
  let tmp26Result4 = null;
  if (null != obj3[featureName]) {
    const obj20 = { pageConfig: obj3[featureName], styles: tmp, useReducedMotion: stateFromStores3 };
    const ActionSheet = tmp2(tmp3[43]).ActionSheet;
    const items6 = [closure_18(PremiumUpsellHero, obj20), , ];
    let tmp26Result = null;
    const obj21 = { style: tmp.textContainer, children: items7 };
    if (true === obj3[featureName].showBetaBadge) {
      const obj22 = { size: tmp2(tmp3[44]).BetaSizes.SMALL, gradient: true, style: tmp.betaTag };
      const tmp5Result = tmp5(tmp3[44]);
      tmp26Result = tmp26(tmp5Result, obj22);
    }
    items7 = [tmp26Result, , ];
    const obj23 = { style: tmp.text, variant: "heading-lg/semibold", accessibilityRole: "header", children: obj3[featureName].title };
    items7[1] = closure_18(tmp2(tmp3[45]).Text, obj23);
    const obj24 = { style: items8, variant: "body-sm/normal", children: obj3[featureName].description };
    items8 = [, ];
    ({ text: arr10[0], description: arr10[1] } = tmp);
    items7[2] = closure_18(tmp2(tmp3[45]).Text, obj24);
    items6[1] = closure_20(closure_4, obj21);
    const obj25 = { style: tmp.buttonContainer, children: items9 };
    const obj26 = { loading, onPress: tmp38, text: mobileRoadblockButtonText, icon: tmp5(tmp3[47]), variant: primaryCtaVariant };
    tmp38 = null;
    const Button = tmp2(tmp3[46]).Button;
    if (!loading) {
      tmp38 = onPress;
    }
    if (useTier0UpsellContent) {
      const intl17 = tmp2(tmp3[21]).intl;
      mobileRoadblockButtonText = intl17.string(tmp2(tmp3[21]).t.cM8bbx);
    } else if (mobileRoadblockButtonText == null) {
      const intl16 = tmp2(tmp3[21]).intl;
      mobileRoadblockButtonText = intl16.string(tmp2(tmp3[21]).t["8x0jKT"]);
    }
    primaryCtaVariant = tmp27.primaryCtaVariant;
    if (primaryCtaVariant == null) {
      let str3 = "primary";
      const tmp2Result28 = tmp2(tmp3[31]);
      if (tmp2Result28.isExpressionPickerUpsellFeature(featureName)) {
        let str4 = "experimental_premium-primary";
        if (useTier0UpsellContent) {
          str4 = "experimental_premium-basic";
        }
        str3 = str4;
      }
      primaryCtaVariant = str3;
    }
    items9 = [closure_18(Button, obj26), ];
    let tmp26Result3 = !tmp27.hideSecondaryCta;
    if (tmp26Result3) {
      const obj27 = { variant: "secondary", text: intl18.string(tmp2(tmp3[21]).t.PcTCB7), onPress: tmp31 };
      const Button2 = tmp2(tmp3[46]).Button;
      intl18 = tmp2(tmp3[21]).intl;
      tmp26Result3 = tmp26(Button2, obj27);
    }
    const obj28 = { startExpanded: true, children: closure_20(closure_4, obj29) };
    obj29 = { children: items6 };
    items9[1] = tmp26Result3;
    items6[2] = closure_20(closure_4, obj25);
    tmp26Result4 = tmp26(ActionSheet, obj28);
  }
  return tmp26Result4;
};
