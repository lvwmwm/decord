// Module ID: 10294
// Function ID: 10295
// Name: PremiumUpsellAlert
// Dependencies: [32, 19, 17, 1196, 1392, 1394, 1071, 10295, 21, 5398, 575, 6121, 7122, 5431, 5925, 6218, 1114, 2183, 10193, 10194, 6214, 5405, 10177, 504, 7879, 5793, 10190, 1503, 7834, 7861, 5934, 1259, 10192, 10322, 5957, 1189, 10323, 2]

// Module 10294 (PremiumUpsellAlert)
import react_native from "react-native" /* 17 */;
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import intl6 from "intl" /* 1114 */;
import AnalyticsUtilsDefault from "AnalyticsUtils" /* 1259 */;
import PremiumUtils from "PremiumUtils" /* 2183 */;
import shared from "shared" /* 5405 */;
import native from "native" /* 5431 */;
import UserSettingsActionCreatorsDefault from "UserSettingsActionCreators" /* 5793 */;
import Text_Text from "Text/Text" /* 5925 */;
import FastImageDefault from "FastImage" /* 6121 */;
import useThemeDefault from "useTheme" /* 6214 */;
import usePremiumTrialOffer from "usePremiumTrialOffer" /* 6218 */;
import useMessageMaxLengthDefault from "useMessageMaxLength" /* 10177 */;
import AssetRegistryDefault from "AssetRegistry" /* 10193 */;
import PremiumUpsellAlertImages from "PremiumUpsellAlertImages" /* 10194 */;
import AppIconConstants from "AppIconConstants" /* 10295 */;
import AssetRegistryDefault2 from "AssetRegistry" /* 10323 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import UnsyncedUserSettingsStore from "UnsyncedUserSettingsStore" /* 1196 */;
import UserStore from "UserStore" /* 1392 */;
import PremiumConstants from "PremiumConstants" /* 1394 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size_mod from "module_2" /* 2 */;

let TIER_0;

let c10;
let c9;
let closure_14;
let closure_15;
let map1;
let metroImportAll;
let obj2;
let obj3;
let size;
let tmp;
let unpackModuleId;
const react_native2 = tmp(7122);
function UpsellImage(image) {
  let tmpResult;
  const source = image.image;
  const style = image.style;
  const style1 = [, ];
  const obj = createStyles;
  style1[0] = obj.useLegacyClassComponentStyles(closure_16).upsellImage;
  style1[1] = style;
  const tmp3 = map1;
  if (typeof source === "object") {
    if ("placeholder" in source) {
      ({ style: style1, source: tmpResult.getAssetSource(source.sources), placeholder: source.placeholder, resizeMode: "contain" });
      tmpResult = react_native2;
    }
    return tmp3(tmp4, { style: style1, source, resizeMode: "contain" });
  }
}
class PremiumUpsellItem {
  constructor(upsellItem) {
    let alertWidth;
    let description;
    let imageStyle;
    let items;
    let items1;
    let style;
    let title;
    upsellItem = upsellItem.upsellItem;
    ({ alertWidth, imageStyle, style } = upsellItem);
    const obj = createStyles;
    const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_16);
    const obj2 = { style: items, children: items1 };
    items = [legacyClassComponentStyles.premiumUpsellContainer, { width: alertWidth }, style];
    const obj3 = { image: upsellItem.image, style: imageStyle };
    ({ title, description } = upsellItem);
    items1 = [map1(UpsellImage, obj3), , ];
    const obj4 = { style: legacyClassComponentStyles.premiumUpsellTitle, variant: "heading-xl/semibold", color: "mobile-text-heading-primary", accessibilityRole: "header", children: title };
    items1[1] = map1(Text_Text.Text, obj4);
    const obj5 = { style: legacyClassComponentStyles.premiumUpsellDescription, variant: "body-md/medium", children: description };
    items1[2] = map1(Text_Text.Text, obj5);
    return gesture(View, obj2);
  }
}
function GlobalEmojiUpsell(arg0) {
  let alertWidth;
  let format2Result;
  let intl4;
  let obj6;
  let tmpResult;
  let tmpResult3;
  let tmpResult4;
  let useTier0Description;
  ({ alertWidth, useTier0Description } = arg0);
  const obj = usePremiumTrialOffer;
  const premiumTrialOffer = obj.usePremiumTrialOffer();
  let skuId;
  if (premiumTrialOffer != null) {
    const subscriptionTrial = premiumTrialOffer.subscriptionTrial;
    if (subscriptionTrial != null) {
      skuId = subscriptionTrial.skuId;
    }
  }
  const intl = tmp(1114).intl;
  const formatResult = intl.format(intl6.t["KEn+LY"], {});
  if (null != skuId) {
    if (metroImportAll.TIER_0 === skuId) {
      const intl3 = tmp(1114).intl;
      const format2 = intl3.format;
      const obj2 = { planName: tmpResult.getPremiumTypeDisplayName(React4.TIER_0) };
      const v1P7x8p = tmp(1114).t["1P7x8p"];
      tmpResult = PremiumUtils;
      format2Result = format2(v1P7x8p, obj2);
    } else {
      format2Result = formatResult;
      if (tmp8.TIER_2 === skuId) {
        const intl5 = tmp(1114).intl;
        const format3 = intl5.format;
        const obj3 = { planName: tmpResult3.getPremiumTypeDisplayName(React4.TIER_2) };
        const v1P7x8p1 = tmp(1114).t["1P7x8p"];
        tmpResult3 = PremiumUtils;
        format2Result = format3(v1P7x8p1, obj3);
      }
    }
  } else {
    format2Result = formatResult;
    if (useTier0Description) {
      const intl2 = tmp(1114).intl;
      const format = intl2.format;
      const obj4 = { planName: tmpResult4.getPremiumTypeDisplayName(React4.TIER_0) };
      const kWBwlJ = tmp(1114).t.kWBwlJ;
      tmpResult4 = PremiumUtils;
      format2Result = format(kWBwlJ, obj4);
    }
  }
  const obj5 = { alertWidth, upsellItem: obj6 };
  obj6 = { image: AssetRegistryDefault, title: intl4.string(intl6.t.UNtcBV), description: format2Result };
  intl4 = tmp(1114).intl;
  return map1(PremiumUpsellItem, obj5);
}
function AnimatedEmojiUpsell(alertWidth) {
  let formatResult;
  let intl;
  let obj2;
  let tmp3Result;
  const obj = { alertWidth: alertWidth.alertWidth, upsellItem: obj2 };
  const useTier0Description = alertWidth.useTier0Description;
  obj2 = { image: PremiumUpsellAlertImages.ANIMATED_EMOJI_UPSELL_IMAGE, title: intl.string(intl6.t.F6rmyq), description: formatResult };
  intl = intl6.intl;
  const intl2 = intl6.intl;
  const format = intl2.format;
  const t = intl6.t;
  const tmp = map1;
  const tmp2 = PremiumUpsellItem;
  if (useTier0Description) {
    const v1a36ee = t["1a36ee"];
    const obj3 = { planName: tmp3Result.getPremiumTypeDisplayName(React4.TIER_0) };
    tmp3Result = PremiumUtils;
    formatResult = format(v1a36ee, obj3);
  } else {
    formatResult = format(t.JxTzzb, {});
  }
  return tmp(tmp2, obj);
}
function PremiumGuildIdentityUpsell(alertWidth) {
  let intl;
  let intl2;
  let obj4;
  alertWidth = alertWidth.alertWidth;
  const obj = createStyles;
  const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_16);
  const obj2 = { alertWidth, imageStyle: legacyClassComponentStyles.largerUpsellImage, upsellItem: obj4 };
  const tmp4 = useThemeDefault();
  const obj3 = shared;
  const isThemeDarkResult = obj3.isThemeDark(tmp4);
  const tmp8 = PremiumUpsellAlertImages;
  obj4 = { image: isThemeDarkResult ? tmp8.GUILD_IDENTITY_EDUCATION_DARK_IMAGE : tmp8.GUILD_IDENTITY_EDUCATION_LIGHT_IMAGE, title: intl.string(intl6.t.OVN9la), description: intl2.string(intl6.t.j0dyAG) };
  intl = tmp(1114).intl;
  intl2 = tmp(1114).intl;
  return map1(PremiumUpsellItem, obj2);
}
function CustomProfilesUpsell(alertWidth) {
  let intl;
  let intl2;
  let obj3;
  alertWidth = alertWidth.alertWidth;
  const obj = createStyles;
  const obj2 = { alertWidth, imageStyle: obj.useLegacyClassComponentStyles(closure_16).customProfileUpsellImage, upsellItem: obj3 };
  obj3 = { image: PremiumUpsellAlertImages.CUSTOM_PROFILE_UPSELL_IMAGE, title: intl.string(intl6.t.rTY76D), description: intl2.string(intl6.t["2LCxoj"]) };
  intl = intl6.intl;
  intl2 = intl6.intl;
  return map1(PremiumUpsellItem, obj2);
}
function CustomAppIconsUpsell(imageSource) {
  let intl;
  let intl2;
  let items;
  let obj4;
  imageSource = imageSource.imageSource;
  const alertWidth = imageSource.alertWidth;
  const obj = createStyles;
  const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_16);
  const arr = getIcons();
  const iconSource = arr.filter((isPremium) => isPremium.isPremium)[0].iconSource;
  const obj3 = { alertWidth, imageStyle: items, upsellItem: obj4 };
  items = [legacyClassComponentStyles.customAppIconsUpsellImage, ];
  let prop;
  const tmp4 = useThemeDefault();
  const obj2 = shared;
  const tmp5 = map1;
  const tmp6 = PremiumUpsellItem;
  if (obj2.isThemeLight(tmp4)) {
    prop = legacyClassComponentStyles.customAppIconUpsellLightImage;
  }
  items[1] = prop;
  if (imageSource == null) {
    imageSource = iconSource;
  }
  obj4 = { image: imageSource, title: intl.string(intl6.t["1B1Cyn"]), description: intl2.string(intl6.t.VL5TYT) };
  intl = tmp(1114).intl;
  intl2 = tmp(1114).intl;
  return tmp5(tmp6, obj3);
}
function LongerMessageUpsell(alertWidth) {
  let intl;
  let intl2;
  let obj4;
  alertWidth = alertWidth.alertWidth;
  const obj = createStyles;
  const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_16);
  const obj2 = { alertWidth, imageStyle: legacyClassComponentStyles.largerUpsellImage, upsellItem: obj4 };
  const tmp4 = useThemeDefault();
  const tmp5 = useMessageMaxLengthDefault();
  const obj3 = shared;
  const isThemeDarkResult = obj3.isThemeDark(tmp4);
  const tmp9 = PremiumUpsellAlertImages;
  obj4 = { image: isThemeDarkResult ? tmp9.LONGER_MESSAGE_UPSELL_DARK_IMAGE : tmp9.LONGER_MESSAGE_UPSELL_LIGHT_IMAGE, title: intl.string(intl6.t["8cjmTj"]), description: intl2.formatToPlainString(intl6.t.moN9wh, { maxLength: tmp5 }) };
  intl = tmp(1114).intl;
  intl2 = tmp(1114).intl;
  return map1(PremiumUpsellItem, obj2);
}
function GuildCapUpsell(alertWidth) {
  let intl;
  let intl2;
  let obj4;
  alertWidth = alertWidth.alertWidth;
  const obj = createStyles;
  const legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_16);
  const obj2 = { alertWidth, imageStyle: legacyClassComponentStyles.largerUpsellImage, upsellItem: obj4 };
  const tmp4 = useThemeDefault();
  const obj3 = shared;
  const isThemeDarkResult = obj3.isThemeDark(tmp4);
  const tmp8 = PremiumUpsellAlertImages;
  obj4 = { image: isThemeDarkResult ? tmp8.GUILD_CAP_UPSELL_DARK_IMAGE : tmp8.GUILD_CAP_UPSELL_LIGHT_IMAGE, title: intl.string(intl6.t["CoNXB+"]), description: intl2.format(intl6.t.mkXb2F, {}) };
  intl = tmp(1114).intl;
  intl2 = tmp(1114).intl;
  return map1(PremiumUpsellItem, obj2);
}
function UploadUpsell(arg0) {
  let alertWidth;
  let dataSavingMode;
  let intl;
  let intl2;
  let item;
  ({ item, alertWidth } = arg0);
  let obj = get_initialized;
  const items = [UnsyncedUserSettingsStore];
  const stateFromStores = obj.useStateFromStores(items, () => dataSavingMode.dataSavingMode);
  const first = _slicedToArray(react.useState(!stateFromStores), 1)[0];
  const children = [map1(UpsellItem, { isInitial: true, upsellItem: item, alertWidth }, unpackModuleId.UPLOAD), ];
  let tmp7Result = null;
  const tmp5 = gesture;
  const tmp6 = closure_15;
  const tmp7 = map1;
  if (first) {
    let obj2 = {
      start: true,
      end: true,
      label: intl.string(intl6.t.ix8XIj),
      subLabel: intl2.string(intl6.t["wC0+Ph"]),
      value: stateFromStores,
      onValueChange: function toggleExtraCompression(dataSavingMode) {
          const obj = UserSettingsActionCreatorsDefault;
          const obj2 = { dataSavingMode };
          const result = obj.updatedUnsyncedSettings(obj2);
        }
    };
    const TableSwitchRow = tmp(7879).TableSwitchRow;
    intl = tmp(1114).intl;
    intl2 = tmp(1114).intl;
    tmp7Result = tmp7(TableSwitchRow, obj2);
  }
  children[1] = tmp7Result;
  return tmp5(tmp6, { children });
}
class PremiumUpsellAlert {
  constructor(initialUpsellKey) {
    let alertWidth;
    let analyticsLocations;
    let analyticsProperties;
    let currentUser;
    let formatToPlainStringResult;
    let getMaxFileSizeForPremiumType;
    let getNitroText;
    let imageSource;
    let intl;
    let intl2;
    let intl3;
    let obj15;
    let onClose;
    let onViewAllPerks;
    let sorted;
    let tmp12Result;
    let tmpResult;
    let tmpResult6;
    initialUpsellKey = initialUpsellKey.initialUpsellKey;
    const analyticsLocation = initialUpsellKey.analyticsLocation;
    let legacyClassComponentStyles;
    let tmp = initialUpsellKey;
    let tmp2 = legacyClassComponentStyles;
    ({ analyticsLocations, analyticsProperties, onClose, imageSource } = initialUpsellKey);
    let obj = initialUpsellKey(legacyClassComponentStyles[9]);
    legacyClassComponentStyles = obj.useLegacyClassComponentStyles(closure_16);
    size = analyticsLocation(legacyClassComponentStyles[27])();
    const diff = Math.min(0.9 * Math.min(size.width, size.height), c28) - c29;
    let c3 = diff;
    let obj2 = initialUpsellKey(legacyClassComponentStyles[23]);
    const items = [UserStore];
    const stateFromStores = obj2.useStateFromStores(items, () => currentUser.getCurrentUser());
    const tmp7 = analyticsLocation(legacyClassComponentStyles[28]);
    const analyticsLocations2 = tmp7(analyticsLocations, analyticsLocation(legacyClassComponentStyles[29]).PREMIUM_UPSELL_ALERT).analyticsLocations;
    analyticsLocation(legacyClassComponentStyles[30])(() => {
      const obj = AnalyticsUtilsDefault;
      const obj2 = { type: "Nitro Upsell", location: analyticsLocation };
      obj.track(constants.OPEN_MODAL, obj2);
    });
    const obj3 = initialUpsellKey(legacyClassComponentStyles[26]);
    const premiumUpsellConfig = obj3.usePremiumUpsellConfig(initialUpsellKey, analyticsLocations2, analyticsLocation);
    const useTier0UpsellContent = premiumUpsellConfig.useTier0UpsellContent;
    const obj4 = { analyticsLocation, analyticsProperties, useTier0UpsellContent };
    ({ getNitroText, onViewAllPerks } = premiumUpsellConfig);
    const ref = analyticsLocations2.useRef(obj4);
    const effect = analyticsLocations2.useEffect(() => {
      ref.current = obj4;
    });
    const items1 = [analyticsLocations2];
    const effect1 = analyticsLocations2.useEffect(() => {
      let analyticsProperties;
      let useTier0UpsellContent;
      ({ analyticsLocation, analyticsProperties, useTier0UpsellContent } = ref.current);
      const obj = { location: analyticsLocation, location_stack: analyticsLocations2, sku_id: useTier0UpsellContent ? metroImportAll.TIER_0 : metroImportAll.TIER_2 };
      const track = AnalyticsUtilsDefault.track;
      const PREMIUM_UPSELL_VIEWED = constants.PREMIUM_UPSELL_VIEWED;
      AnalyticsUtilsDefault;
      const merged = Object.assign(analyticsProperties);
      track(PREMIUM_UPSELL_VIEWED, obj);
    }, items1);
    const obj5 = {
      confirmColor: initialUpsellKey(legacyClassComponentStyles[35]).ButtonColors.GREEN,
      confirmText: getNitroText,
      renderConfirmIcon() {
        const obj = { source: AssetRegistryDefault2, style: legacyClassComponentStyles.nitroWheel, resizeMode: "contain" };
        const tmp = FastImageDefault;
        const tmp2 = map1(tmp, obj);
        if (unpackModuleId.GLOBAL_EMOJI !== initialUpsellKey) {
          if (unpackModuleId.ANIMATED_EMOJI !== initialUpsellKey) {
            if (unpackModuleId.CUSTOM_PROFILES !== initialUpsellKey) {
              if (unpackModuleId.PREMIUM_GUILD_PROFILE !== initialUpsellKey) {
                if (unpackModuleId.APP_ICONS !== initialUpsellKey) {
                  return null;
                }
              }
            }
          }
        }
        return tmp2;
      },
      cancelText: intl.string(initialUpsellKey(legacyClassComponentStyles[16]).t.cpT0Cq),
      onClose,
      onConfirm: onViewAllPerks,
      children: tmp12Result
    };
    const tmp13 = analyticsLocation(legacyClassComponentStyles[34]);
    intl = initialUpsellKey(legacyClassComponentStyles[16]).intl;
    const tmp4 = analyticsLocation;
    if (constants2.GLOBAL_EMOJI === initialUpsellKey) {
      const obj6 = { alertWidth: diff, useTier0Description: useTier0UpsellContent };
      tmp12Result = tmp12(GlobalEmojiUpsell, obj6);
    } else if (constants2.ANIMATED_EMOJI === initialUpsellKey) {
      const obj7 = { alertWidth: diff, useTier0Description: useTier0UpsellContent };
      tmp12Result = tmp12(AnimatedEmojiUpsell, obj7);
    } else if (constants2.CUSTOM_PROFILES === initialUpsellKey) {
      const obj8 = { alertWidth: diff };
      tmp12Result = tmp12(CustomProfilesUpsell, obj8);
    } else if (constants2.APP_ICONS === initialUpsellKey) {
      const obj9 = { alertWidth: diff, imageSource };
      tmp12Result = tmp12(CustomAppIconsUpsell, obj9);
    } else if (constants2.PREMIUM_GUILD_PROFILE === initialUpsellKey) {
      const obj10 = { alertWidth: diff };
      tmp12Result = tmp12(PremiumGuildIdentityUpsell, obj10);
    } else if (constants2.LONGER_MESSAGE === initialUpsellKey) {
      const obj11 = { alertWidth: diff };
      tmp12Result = tmp12(LongerMessageUpsell, obj11);
    } else if (constants2.GUILD_CAP === initialUpsellKey) {
      const obj12 = { alertWidth: diff };
      tmp12Result = tmp12(GuildCapUpsell, obj12);
    } else if (constants2.UPLOAD === initialUpsellKey) {
      const obj13 = { key: constants2.UPLOAD, image: tmp(tmp2[19]).FILE_UPLOAD_UPSELL_IMAGE, activeTitle: intl2.string(tmp(tmp2[16]).t["1EOZqw"]), passiveTitle: intl3.string(tmp(tmp2[16]).t.tB51W4), description: formatToPlainStringResult };
      intl2 = tmp(tmp2[16]).intl;
      intl3 = tmp(tmp2[16]).intl;
      const tmp15 = UploadUpsell;
      if (useTier0UpsellContent) {
        const intl4 = tmp(tmp2[16]).intl;
        const formatToPlainString = intl4.formatToPlainString;
        const obj14 = { premiumPlan: tmpResult.getPremiumTypeDisplayName(closure_9.TIER_0), premiumMaxSize: getMaxFileSizeForPremiumType(TIER_0, obj15) };
        const Z7Xb7H = tmp(tmp2[16]).t.Z7Xb7H;
        tmpResult = tmp(tmp2[17]);
        obj15 = { isEclairUploadLimitRaised: tmpResult6.getIsEclairEnabled("PremiumUpsellAlert") };
        getMaxFileSizeForPremiumType = tmp(tmp2[17]).getMaxFileSizeForPremiumType;
        TIER_0 = closure_9.TIER_0;
        tmp(tmp2[17]);
        tmpResult6 = tmp(tmp2[32]);
        formatToPlainStringResult = formatToPlainString(Z7Xb7H, obj14);
      } else {
        const tmpResult7 = tmp(tmp2[26]);
        formatToPlainStringResult = tmpResult7.getUploadUpsellDescription(stateFromStores);
      }
      const obj16 = { item: obj13, alertWidth: diff };
      tmp12Result = tmp12(tmp15, obj16);
    } else {
      const obj17 = {
        style: legacyClassComponentStyles.carousel,
        width: diff,
        pageIndicatorStyle: legacyClassComponentStyles.pageIndicatorStyle,
        children: sorted.map((key) => {
            const obj = { isInitial: initialUpsellKey === key.key, upsellItem: key, alertWidth };
            return map1(UpsellItem, obj, key.key);
          })
      };
      const tmp4Result = tmp4(tmp2[33]);
      const tmpResult8 = tmp(tmp2[26]);
      const upsellItems = tmpResult8.getUpsellItems(stateFromStores);
      sorted = upsellItems.sort((key) => {
        let num = 1;
        if (key.key === initialUpsellKey) {
          num = -1;
        }
        return num;
      });
      tmp12Result = tmp12(tmp4Result, obj17);
    }
    return closure_13(tmp13, obj5);
  }
}
const View = react_native.View;
({ PremiumSubscriptionSKUs: metroImportAll, PremiumTypes: c9 } = PremiumConstants);
({ AnalyticEvents: c10, UpsellTypes: unpackModuleId } = Constants);
const getIcons = AppIconConstants.getIcons;
({ jsx: map1, jsxs: closure_14, Fragment: closure_15 } = Fragment);
let obj = { carousel: { alignItems: "center" }, upsellContainer: { alignItems: "center" }, premiumUpsellContainer: { alignItems: "center", paddingHorizontal: 8 }, nitroWheel: { width: 32, height: 32, marginVertical: -8 }, upsellImage: { height: 80, width: 120 }, upsellTitle: { marginBottom: 8, textAlign: "center" }, premiumUpsellTitle: obj2, upsellDescription: { textAlign: "center" }, premiumUpsellDescription: { textAlign: "center" }, pageIndicatorStyle: { marginTop: 16 }, largerUpsellImage: { height: 154, width: 226 }, customProfileUpsellImage: { width: 240, height: 194 }, loadingIndicator: { height: 170 }, customAppIconUpsellLightImage: obj3, customAppIconsUpsellImage: size };
obj2 = { marginVertical: nativeDefault.space.PX_8, textAlign: "center" };
const createLegacyClassComponentStyles = createStyles.createLegacyClassComponentStyles;
obj3 = { borderColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST, borderWidth: 2 };
size = { height: 80, width: 80, borderRadius: nativeDefault.radii.lg };
const authStore3 = createLegacyClassComponentStyles(obj);
const PureComponent = react.PureComponent;
class UpsellItem extends PureComponent {
  render() {
    let activeTitle;
    let description;
    let items;
    let items1;
    const tmp = closure_16(this.context);
    const props = this.props;
    const upsellItem = props.upsellItem;
    let passiveTitle = upsellItem.passiveTitle;
    const obj = { style: items, children: items1 };
    items = [tmp.upsellContainer, { width: props.alertWidth }];
    const isInitial = props.isInitial;
    const obj2 = { image: upsellItem.image };
    ({ activeTitle, description } = upsellItem);
    items1 = [map1(UpsellImage, obj2), , ];
    const obj3 = { style: tmp.upsellTitle, variant: "body-md/medium", color: "mobile-text-heading-primary", children: passiveTitle };
    const Text = Text_Text.Text;
    const tmp2 = gesture;
    const tmp3 = View;
    if (isInitial) {
      passiveTitle = activeTitle;
    }
    items1[1] = map1(Text, obj3);
    const obj4 = { style: tmp.upsellDescription, variant: "body-sm/medium", children: description };
    items1[2] = map1(Text_Text.Text, obj4);
    return tmp2(tmp3, obj);
  }
}
const prototype = UpsellItem.prototype;
UpsellItem.contextType = native.ThemeContext;
UpsellItem.defaultProps = { isInitial: false };
let c28 = 500;
let c29 = 32;
size = size_mod;
let result = size.fileFinishedImporting("modules/premium/roadblocks/native/views/PremiumUpsellAlert.tsx");

export default PremiumUpsellAlert;
export { PremiumUpsellItem };
export { PremiumUpsellAlert };
