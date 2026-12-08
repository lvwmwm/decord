// Module ID: 10298
// Function ID: 10299
// Name: PremiumPerkCard
// Dependencies: [19, 17, 1391, 1071, 21, 5732, 10299, 2179, 10300, 10301, 8211, 7640, 1113, 10303, 10352, 5711, 2194, 5189, 575, 10092, 5907, 10353, 5725, 2]
// Exports: default, usePerkCardHeight, usePremiumPerkCard

// Module 10298 (PremiumPerkCard)
import nativeDefault from "native" /* 575 */;
import intl38 from "intl" /* 1113 */;
import PremiumConstants from "PremiumConstants" /* 1391 */;
import Text_Text from "Text/Text" /* 5711 */;
import components_Button_Button from "components/Button/Button" /* 5725 */;
import useFontScale from "useFontScale" /* 5732 */;
import FastImageDefault from "FastImage" /* 5907 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7640 */;
import openUserSettings from "openUserSettings" /* 8211 */;
import _modDef10352 from "module_10352" /* 10352 */;
import PillTextDefault from "PillText" /* 10353 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5189 */;
import size from "module_2" /* 2 */;

let c10;
let c9;
let closure_4;
let hasOwnProperty;
let metroImportAll;
let metroImportDefault;
let tmp12;
const HelpdeskUtilsDefault = tmp12(2194);
({ View: closure_4, ScrollView: hasOwnProperty } = react_native);
const PremiumTypes = PremiumConstants.PremiumTypes;
({ HelpdeskArticles: metroImportDefault, UserSettingsSections: metroImportAll } = Constants);
({ jsx: c9, jsxs: c10 } = Fragment);
const PerkCardVariant = { NARROW: 0, [0]: "NARROW", WIDE: 1, [1]: "WIDE" };
const frozen = Object.freeze({ [PerkCardVariant.NARROW]: { width: 300, height: 364, scaledFontHeight: 440 }, [PerkCardVariant.WIDE]: { width: 320, height: 364, scaledFontHeight: 440 } });
let closure_13 = createStyles.createStyles((arg0) => {
  let obj2;
  let obj5;
  const obj = { container: obj2, headerComponent: { width: "100%", borderTopLeftRadius: nativeDefault.radii.sm, borderTopRightRadius: nativeDefault.radii.sm, overflow: "hidden" }, image: { width: "100%", borderTopLeftRadius: nativeDefault.radii.sm, borderTopRightRadius: nativeDefault.radii.sm }, title: { marginTop: 16, marginHorizontal: 16 }, description: obj5, button: { marginTop: "auto", marginHorizontal: 16, marginBottom: 16 }, imageContainer: { position: "relative", alignItems: "center", justifyContent: "center" }, imageOverlayText: { color: nativeDefault.colors.WHITE, fontSize: 14 }, imageOverlayTextContainer: { position: "absolute", bottom: "10%", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, paddingHorizontal: 12, paddingVertical: 4, justifyContent: "center", alignItems: "center" }, pillTextContainer: { position: "absolute", width: "auto", top: -8, left: 10 } };
  obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH, borderRadius: nativeDefault.radii.sm, width: frozen[arg0].width };
  const merged = Object.assign(nativeDefault.shadows.SHADOW_LOW);
  ({ width: "100%", borderTopLeftRadius: nativeDefault.radii.sm, borderTopRightRadius: nativeDefault.radii.sm, overflow: "hidden" });
  let num = 8;
  ({ width: "100%", borderTopLeftRadius: nativeDefault.radii.sm, borderTopRightRadius: nativeDefault.radii.sm });
  const tmp4 = obj;
  if (arg0 === obj.WIDE) {
    num = 24;
  }
  obj5 = { marginTop: 8, marginHorizontal: 16, marginBottom: num };
  const tmp5 = arg0 === tmp4.NARROW && { height: "100%" };
  const merged1 = Object.assign(tmp5);
  ({ color: nativeDefault.colors.WHITE, fontSize: 14 });
  ({ position: "absolute", bottom: "10%", borderRadius: nativeDefault.radii.round, backgroundColor: nativeDefault.colors.BACKGROUND_MOD_STRONG, paddingHorizontal: 12, paddingVertical: 4, justifyContent: "center", alignItems: "center" });
  return obj;
});
const result = size.fileFinishedImporting("modules/premium/native/PremiumPerkCard.tsx");

export default function PremiumPerkCard(variant) {
  let Text;
  let bodyComponent;
  let buttonOnPress;
  let cta;
  let description;
  let headerComponent;
  let imageOverlayText;
  let imageSrc;
  let imageStyle;
  let items;
  let items1;
  let items2;
  let items4;
  let items5;
  let obj;
  let obj15;
  let obj5;
  let pillText;
  let style;
  let title;
  let titleStyle;
  let tmp10;
  let tmp19;
  ({ description, bodyComponent, headerComponent, imageSrc, imageStyle, buttonOnPress, cta } = variant);
  ({ style, title, titleStyle } = variant);
  if (cta === undefined) {
    const intl = intl38.intl;
    cta = intl.string(intl38.t.jVcuVY);
  }
  let WIDE = variant.variant;
  if (WIDE === undefined) {
    WIDE = obj.WIDE;
  }
  ({ imageOverlayText, pillText } = variant);
  const tmp4 = closure_13(WIDE);
  const NARROW = obj.NARROW;
  const tmp5 = obj;
  obj = useFontScale;
  const tmp9 = obj.useFontScale() > 1 ? frozen[NARROW].scaledFontHeight : frozen[NARROW].height;
  if (null != imageSrc) {
    if (typeof imageSrc === "object") {
      let tmp15;
      let tmp16;
      if ("placeholder" in imageSrc) {
        const obj2 = { image: imageSrc, style: items };
        items = [tmp4.image, imageStyle];
        tmp15 = React4(tmp6(10092).PremiumImage, obj2);
        tmp16 = React4;
      }
      let tmp18 = tmp15;
      if (null != imageOverlayText) {
        const obj3 = { style: tmp4.imageContainer, children: items1 };
        items1 = [tmp15, ];
        const obj4 = { style: tmp4.imageOverlayTextContainer, children: tmp16(Text, obj5) };
        obj5 = { style: tmp4.imageOverlayText, variant: "body-md/semibold", children: imageOverlayText.toUpperCase() };
        Text = tmp6(5711).Text;
        items1[1] = tmp16(React3, obj4);
        tmp18 = authStore(React3, obj3);
      }
      tmp10 = tmp18;
    }
    const obj6 = { style: items2, source: imageSrc };
    items2 = [tmp4.image, imageStyle];
    tmp15 = React4(FastImageDefault, obj6);
    tmp16 = React4;
  } else {
    tmp10 = null;
    if (null != headerComponent) {
      const obj7 = { style: tmp4.headerComponent, children: headerComponent };
      tmp10 = React4(React3, obj7);
    }
  }
  if (null != description) {
    const obj8 = { variant: "body-sm/normal", children: description };
    tmp19 = React4(tmp6(5711).Text, obj8);
  } else {
    tmp19 = null;
    if (null != bodyComponent) {
      tmp19 = bodyComponent;
    }
  }
  const items3 = [tmp4.container, , ];
  let tmp23 = WIDE === tmp5.NARROW;
  const tmp21 = authStore;
  if (tmp23) {
    tmp23 = { height: tmp9 };
    const obj9 = { height: tmp9 };
  }
  const obj10 = { style: items3, children: items4 };
  items3[1] = tmp23;
  items3[2] = style;
  let tmp24 = null != pillText;
  if (tmp24) {
    const obj11 = { pillText, style: tmp4.pillTextContainer };
    tmp24 = React4(PillTextDefault, obj11);
  }
  items4 = [tmp24, tmp10, , , ];
  const obj12 = { style: items5, variant: "heading-lg/semibold", accessibilityRole: "header", children: title };
  items5 = [tmp4.title, titleStyle];
  items4[2] = React4(Text_Text.Text, obj12);
  const obj13 = { style: tmp4.description, children: tmp19 };
  items4[3] = React4(hasOwnProperty, obj13);
  let tmp27Result = null != buttonOnPress;
  if (tmp27Result) {
    const obj14 = { style: tmp4.button, children: React4(components_Button_Button.Button, obj15) };
    obj15 = { size: "sm", variant: "secondary", text: cta, onPress: buttonOnPress };
    tmp27Result = tmp27(tmp22, obj14);
  }
  items4[4] = tmp27Result;
  return tmp21(React3, obj10);
};
export const PerkCardTypes = { CUSTOM_PROFILE: "customProfile", CLIENT_THEMES: "clientThemes", SERVER_BOOSTS: "serverBoosts", GREYED_SERVER_BOOSTS: "greyServerBoosts", CUSTOM_APP_ICONS: "customAppIcons", EMOJI: "emoji", CUSTOM_SOUNDS: "customSounds", STICKER: "sticker", EARLY_ACCESS: "earlyAccess", MEMBER_PRICING: "memberPricing", LARGE_UPLOADS: "largeUploads", HD_VIDEO: "hdVideo", SUPER_REACTIONS: "superReactions", ENTRACE_SOUNDS: "entranceSounds", BADGE: "badge", GREYED_BADGE: "greyBadge", XBOX_GAME_PASS: "xboxGamePass" };
export { PerkCardVariant };
export const PERK_CARD_SIZES = frozen;
export function usePerkCardHeight(NARROW) {
  const obj = useFontScale;
  return obj.useFontScale() > 1 ? frozen[NARROW].scaledFontHeight : frozen[NARROW].height;
}
export function usePremiumPerkCard() {
  let Text;
  let format;
  let intl;
  let intl10;
  let intl11;
  let intl12;
  let intl13;
  let intl14;
  let intl15;
  let intl16;
  let intl17;
  let intl18;
  let intl19;
  let intl2;
  let intl20;
  let intl21;
  let intl22;
  let intl23;
  let intl24;
  let intl25;
  let intl26;
  let intl27;
  let intl28;
  let intl29;
  let intl3;
  let intl30;
  let intl31;
  let intl32;
  let intl33;
  let intl34;
  let intl35;
  let intl4;
  let intl5;
  let intl6;
  let intl7;
  let intl8;
  let intl9;
  let obj10;
  let obj11;
  let obj12;
  let obj13;
  let obj14;
  let obj15;
  let obj16;
  let obj17;
  let obj18;
  let obj19;
  let obj20;
  let obj21;
  let obj23;
  let obj24;
  let obj5;
  let obj6;
  let obj7;
  let obj8;
  let obj9;
  let prop;
  let stringResult;
  let subscriptionPlansLoaded;
  let tmp12Result;
  const tmp = subscriptionPlansLoaded;
  let obj = subscriptionPlansLoaded(10299);
  subscriptionPlansLoaded = obj.useSubscriptionPlansLoaded();
  let obj2 = subscriptionPlansLoaded(2179);
  const maxFileSizeForPremiumType = obj2.getMaxFileSizeForPremiumType(PremiumTypes.TIER_2);
  let obj3 = subscriptionPlansLoaded(10300);
  const isUserEligibleForThirdPartyPerks = obj3.useIsUserEligibleForThirdPartyPerks();
  let state;
  if (isUserEligibleForThirdPartyPerks != null) {
    state = isUserEligibleForThirdPartyPerks.state;
  }
  const UPSELL = tmp(10301).ThirdPartyPerkClaimState.UPSELL;
  const callback = react.useCallback(() => {
    const obj2 = { screen: constants.COLLECTIBLES_SHOP, params: { analyticsSource: AnalyticsLocationDefault.PREMIUM_MARKETING_PERK_CARD } };
    const obj = subscriptionPlansLoaded(dependencyMap[10]);
    ({ analyticsSource: AnalyticsLocationDefault.PREMIUM_MARKETING_PERK_CARD });
    obj.openUserSettings(obj2);
  }, []);
  const callback1 = react.useCallback(() => {
    const obj = subscriptionPlansLoaded(dependencyMap[10]);
    const obj2 = { screen: constants.PROFILE_CUSTOMIZATION };
    obj.openUserSettings(obj2);
  }, []);
  const items = [subscriptionPlansLoaded];
  const callback2 = react.useCallback(() => {
    const obj = subscriptionPlansLoaded(dependencyMap[10]);
    const obj2 = { screen: constants.APPEARANCE_THEME_PICKER };
    obj.openUserSettings(obj2);
  }, []);
  const callback3 = react.useCallback(() => {
    let obj3;
    const obj2 = { screen: metroImportAll.GUILD_BOOSTING, params: obj3 };
    obj3 = { shouldFetchSubscriptionPlans: !subscriptionPlansLoaded };
    const obj = openUserSettings;
    obj.openUserSettings(obj2);
  }, items);
  const obj4 = { customProfile: obj5, clientThemes: obj6, serverBoosts: obj7, greyServerBoosts: obj8, customAppIcons: obj9, emoji: obj10, customSounds: obj11, sticker: obj12, earlyAccess: obj13, memberPricing: obj14, largeUploads: obj15, hdVideo: obj16, superReactions: obj17, entranceSounds: obj18, badge: obj19, greyBadge: obj20, xboxGamePass: obj21 };
  obj5 = { title: intl.string(tmp(1113).t.KcyDwF), description: intl2.string(tmp(1113).t.Mt3U1W), imageSrc: tmp(10303).PremiumPerkImages.customProfile, buttonOnPress: callback1 };
  const callback4 = react.useCallback(() => {
    const obj = subscriptionPlansLoaded(dependencyMap[10]);
    const obj2 = { screen: constants.APP_ICONS };
    obj.openUserSettings(obj2);
  }, []);
  intl = tmp(1113).intl;
  intl2 = tmp(1113).intl;
  obj6 = { title: intl3.string(tmp(1113).t.kWM48G), description: intl4.string(tmp(1113).t.CjRASJ), imageSrc: tmp(10303).PremiumPerkImages.clientTheme, buttonOnPress: callback2 };
  intl3 = tmp(1113).intl;
  intl4 = tmp(1113).intl;
  obj7 = { title: intl5.string(tmp(1113).t["NyDu/6"]), description: intl6.string(tmp(1113).t["4pEwXL"]), imageSrc: tmp(10303).PremiumPerkImages.serverBoosts, buttonOnPress: callback3 };
  intl5 = tmp(1113).intl;
  intl6 = tmp(1113).intl;
  obj8 = { title: intl7.string(tmp(1113).t["NyDu/6"]), description: intl8.string(tmp(1113).t["4pEwXL"]), imageSrc: tmp(10303).PremiumPerkImages.greyServerBoosts, imageOverlayText: intl9.string(tmp(1113).t["/VzCKE"]) };
  intl7 = tmp(1113).intl;
  intl8 = tmp(1113).intl;
  intl9 = tmp(1113).intl;
  obj9 = { title: intl10.string(tmp(1113).t.OuItFi), description: intl11.string(tmp(1113).t.mPyrE6), imageSrc: tmp(10303).PremiumPerkImages.customIcons, buttonOnPress: callback4 };
  intl10 = tmp(1113).intl;
  intl11 = tmp(1113).intl;
  obj10 = { title: intl12.string(tmp(1113).t["R2IV/Q"]), description: intl13.string(tmp(1113).t.R5Xag2), imageSrc: tmp(10303).PremiumPerkImages.emoji };
  intl12 = tmp(1113).intl;
  intl13 = tmp(1113).intl;
  obj11 = { title: intl14.string(tmp(1113).t.LWsArT), description: intl15.string(tmp(1113).t["4lSyCY"]), imageSrc: tmp(10303).PremiumPerkImages.customSounds };
  intl14 = tmp(1113).intl;
  intl15 = tmp(1113).intl;
  obj12 = { title: intl16.string(tmp(1113).t.tzdIwI), description: intl17.string(tmp(1113).t.hJG8ZN), imageSrc: tmp(10303).PremiumPerkImages.sticker };
  intl16 = tmp(1113).intl;
  intl17 = tmp(1113).intl;
  obj13 = { title: intl18.string(tmp(1113).t.EYxi0o), description: intl19.string(tmp(1113).t.M9AIt1), imageSrc: tmp(10303).PremiumPerkImages.earlyAccess };
  intl18 = tmp(1113).intl;
  intl19 = tmp(1113).intl;
  obj14 = { title: intl20.string(tmp(1113).t["H4/NBN"]), description: intl21.string(tmp(1113).t.wo3D3T), imageSrc: tmp(10303).PremiumPerkImages.memberPricing, buttonOnPress: callback };
  intl20 = tmp(1113).intl;
  intl21 = tmp(1113).intl;
  obj15 = { title: intl22.formatToPlainString(tmp(1113).t.jqhAdL, { premiumMaxSize: maxFileSizeForPremiumType }), description: intl23.formatToPlainString(tmp(1113).t["HI+cfm"], { premiumMaxSize: maxFileSizeForPremiumType }), imageSrc: tmp(10303).PremiumPerkImages.largeUploads };
  intl22 = tmp(1113).intl;
  intl23 = tmp(1113).intl;
  obj16 = { title: intl24.string(tmp(1113).t.RSXQYO), description: intl25.string(tmp(1113).t.ymCPxp), imageSrc: tmp(10303).PremiumPerkImages.hdVideo };
  intl24 = tmp(1113).intl;
  intl25 = tmp(1113).intl;
  obj17 = { title: intl26.string(tmp(1113).t["6S7kO7"]), description: intl27.string(tmp(1113).t.A0U9fk), imageSrc: tmp(10303).PremiumPerkImages.superReaction };
  intl26 = tmp(1113).intl;
  intl27 = tmp(1113).intl;
  obj18 = { title: intl28.string(tmp(1113).t["f4M+H9"]), description: intl29.string(tmp(1113).t["7ZCYvC"]), imageSrc: tmp(10303).PremiumPerkImages.entranceSounds };
  intl28 = tmp(1113).intl;
  intl29 = tmp(1113).intl;
  obj19 = { title: intl30.string(tmp(1113).t.dcFfSJ), description: intl31.string(tmp(1113).t["37MFFq"]), imageSrc: tmp(10303).PremiumPerkImages.badge };
  intl30 = tmp(1113).intl;
  intl31 = tmp(1113).intl;
  obj20 = { title: intl32.string(tmp(1113).t.dcFfSJ), description: intl33.string(tmp(1113).t["37MFFq"]), imageSrc: tmp(10303).PremiumPerkImages.greyBadge, imageOverlayText: intl34.string(tmp(1113).t["/VzCKE"]) };
  intl32 = tmp(1113).intl;
  intl33 = tmp(1113).intl;
  intl34 = tmp(1113).intl;
  obj21 = { title: intl35.string(tmp(1113).t.aJE9i1), imageSrc: { uri: _modDef10352 }, imageStyle: { aspectRatio: 1.9789473684210526 }, imageOverlayText: stringResult, bodyComponent: closure_9(Text, obj23) };
  intl35 = tmp(1113).intl;
  stringResult = null;
  ({ uri: _modDef10352 });
  if (state === UPSELL) {
    const intl36 = tmp(1113).intl;
    stringResult = intl36.string(tmp(1113).t["/VzCKE"]);
  }
  obj23 = { variant: "body-sm/normal", children: format(prop, obj24) };
  Text = tmp(5711).Text;
  const intl37 = tmp(1113).intl;
  format = intl37.format;
  obj24 = { termsLink: tmp12Result.getArticleURL(NITRO_2_POINT_0.NITRO_2_POINT_0) };
  prop = tmp(1113).t["9Wv+8h"];
  tmp12Result = HelpdeskUtilsDefault;
  return obj4;
}
