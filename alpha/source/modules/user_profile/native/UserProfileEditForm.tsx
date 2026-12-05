// Module ID: 16490
// Function ID: 16491
// Name: UserProfileEditForm
// Dependencies: [19, 17, 8829, 10334, 8713, 7660, 1071, 5211, 1081, 16491, 21, 1658, 5186, 575, 7302, 16492, 2179, 7609, 7636, 16381, 8645, 16397, 1113, 8717, 14874, 8808, 16399, 8641, 6936, 7295, 11389, 16410, 10386, 12400, 8732, 8809, 12833, 8648, 8813, 504, 8834, 15755, 5216, 15149, 8806, 8800, 15572, 16493, 16417, 16430, 5707, 16431, 8643, 16494, 16505, 16510, 16516, 8646, 16518, 16519, 16523, 16527, 16532, 16432, 16533, 16442, 5247, 15575, 16400, 14662, 14675, 16534, 14857, 16535, 16539, 16541, 2]
// Exports: default

// Module 16490 (UserProfileEditForm)
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import intl4 from "intl" /* 1113 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2179 */;
import Text_Text from "Text/Text" /* 5707 */;
import ProfilePendingImageTypes from "ProfilePendingImageTypes" /* 7302 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7609 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7636 */;
import Constants2 from "Constants" /* 7660 */;
import ProfileCustomizationUtils from "ProfileCustomizationUtils" /* 8645 */;
import Constants3 from "Constants" /* 8713 */;
import useUserProfileColors from "useUserProfileColors" /* 8717 */;
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8834 */;
import UserProfilePrimaryInfoDefault from "UserProfilePrimaryInfo" /* 14675 */;
import MobileWidgetEditingExperiment from "MobileWidgetEditingExperiment" /* 14874 */;
import PendingBadgeSettings from "PendingBadgeSettings" /* 15755 */;
import useOpenChangeBannerActionSheetDefault from "useOpenChangeBannerActionSheet" /* 16381 */;
import UserProfileEditFormTextFieldDefault from "UserProfileEditFormTextField" /* 16431 */;
import UserProfilePrimaryGuildEditButtonDefault from "UserProfilePrimaryGuildEditButton" /* 16432 */;
import UserProfileEditConstants from "UserProfileEditConstants" /* 16491 */;
import AssetRegistryDefault from "AssetRegistry" /* 16492 */;
import UserProfileEditThemeDefault from "UserProfileEditTheme" /* 16516 */;
import UserProfileAvatarDecorationEditButtonDefault from "UserProfileAvatarDecorationEditButton" /* 16518 */;
import UserProfileEffectEditButtonDefault from "UserProfileEffectEditButton" /* 16519 */;
import UserProfileFrameEditButtonDefault from "UserProfileFrameEditButton" /* 16523 */;
import UserProfileNameplateEditButtonDefault from "UserProfileNameplateEditButton" /* 16527 */;
import UserProfileEditFormTabsDefault from "UserProfileEditFormTabs" /* 16535 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8829 */;
import ProfileCustomizationNavigationStore_mod from "ProfileCustomizationNavigationStore" /* 10334 */;
import Constants from "Constants" /* 1071 */;
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5211 */;
import Fragment from "Fragment" /* 21 */;
import module_1658 from "module_1658" /* 1658 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let ScrollView;
let c10;
let c9;
let closure_12;
let closure_15;
let closure_16;
let closure_17;
let closure_4;
let obj2;
let tmp2;
let unpackModuleId;
const UserProfileEditBannerButtonDefault = tmp2(16397);
function EditUserProfileBanner(arg0) {
  let banner;
  let disabled;
  let displayProfile;
  let intl;
  let isTryItOut;
  let obj4;
  let pendingAccentColor;
  let pendingAvatarSrc;
  let pendingBanner;
  let pendingThemeColors;
  let showRemoveBanner;
  let tmp2Result;
  let tryItOutBanner;
  let user;
  ({ user, displayProfile, pendingBanner, tryItOutBanner, isTryItOut, pendingAvatarSrc, pendingAccentColor, pendingThemeColors, disabled } = arg0);
  if (isTryItOut) {
    if (tryItOutBanner == null) {
      tryItOutBanner = obj3;
    }
    pendingBanner = tryItOutBanner;
  }
  const obj = PremiumUtilsDefault;
  const canUseCollectiblesResult = obj.canUseCollectibles(user);
  const tmp5 = useAnalyticsLocationsDefault;
  const analyticsLocations = tmp5(AnalyticsLocationDefault.EDIT_BANNER).analyticsLocations;
  const obj2 = { user, analyticsLocations, isTryItOut, showRemoveBanner: showRemoveBanner(pendingBanner, banner) };
  banner = undefined;
  const tmp6 = useOpenChangeBannerActionSheetDefault;
  showRemoveBanner = ProfileCustomizationUtils.showRemoveBanner;
  ProfileCustomizationUtils;
  if (displayProfile != null) {
    banner = displayProfile.banner;
  }
  obj3 = { value: analyticsLocations, children: closure_15(tmp2Result, obj4) };
  const tmp6Result = tmp6(obj2);
  const AnalyticsLocationProvider = tmp7(7609).AnalyticsLocationProvider;
  let banner1;
  obj4 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: 12, showProfilePreviewButton: canUseCollectiblesResult, onPressEdit: tmp6Result, editButtonAccessibilityLabel: intl.string(intl4.t.VqsHy0), editDisabled: disabled };
  tmp2Result = UserProfileEditBannerButtonDefault;
  if (displayProfile != null) {
    banner1 = displayProfile.banner;
  }
  intl = tmp7(1113).intl;
  return closure_15(AnalyticsLocationProvider, obj3);
}
function ProfileThemeContainerColors(arg0) {
  let children;
  let profileTheme;
  ({ profileTheme, children } = arg0);
  const obj = useUserProfileColors;
  const userProfileColors = obj.useUserProfileColors(profileTheme);
  const obj2 = { children: children(obj3) };
  obj3 = { containerBackground: userProfileColors.containerBackground, containerBorderColor: userProfileColors.containerBorderColor };
  return closure_15(authStore3, obj2);
}
function MainUserProfileEditForm(arg0) {
  let isMobileWidgetEditingEnabled;
  const obj2 = { isWidgetEditingEnabled: isMobileWidgetEditingEnabled };
  const obj = MobileWidgetEditingExperiment;
  isMobileWidgetEditingEnabled = obj.useIsMobileWidgetEditingEnabled("UserProfileEditForm");
  const merged = Object.assign(arg0);
  return closure_15(UserProfileEditFormContent, obj2);
}
function UserProfileEditFormContent(currentUser) {
  let autoFocusElement;
  let c18;
  let c19;
  let c20;
  let c21;
  let c23;
  let c24;
  let c26;
  let c27;
  let c28;
  let c29;
  let c32;
  let c33;
  let c53;
  let c55;
  let c56;
  let children;
  let handleHeaderLayout;
  let header;
  let headerStyle;
  let isSubmitting;
  let items;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let measureTabsY;
  let obj11;
  let obj16;
  let obj22;
  let obj9;
  let onLayout;
  let onScroll;
  let onScrollViewLayout;
  let onStickyTabsLayout;
  let ownsAnyBadge;
  let pendingAccentColor;
  let pendingAvatar;
  let pendingBadgeDisplayOrder;
  let pendingBanner;
  let pendingLegacyUsernameDisabled;
  let pendingNameplate;
  let pendingPrimaryGuildId;
  let pendingProfileFrame;
  let pendingThemeColors;
  let ref;
  let scrollHandler;
  let secondaryColor;
  let stickyTranslateY;
  let str5;
  let tabsAnchor;
  let tabsBarHeight;
  let theme;
  let tmp34;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp44;
  let tmp5Result17;
  let tmp64;
  let tmp66;
  let tryItOutBanner;
  let tryItOutThemeColors;
  let width;
  currentUser = currentUser.currentUser;
  ({ header, autoFocusElement } = currentUser);
  const initialTab = currentUser.initialTab;
  let flag = currentUser.isTryItOut;
  if (flag === undefined) {
    flag = false;
  }
  let flag2 = currentUser.isWidgetEditingEnabled;
  if (flag2 === undefined) {
    flag2 = false;
  }
  let sharedValue1;
  let ref1;
  let ref2;
  let ref3;
  let ref4;
  let onFocus;
  let value;
  isSubmitting = undefined;
  c18 = undefined;
  c19 = undefined;
  c20 = undefined;
  c21 = undefined;
  pendingThemeColors = undefined;
  c23 = undefined;
  c24 = undefined;
  tryItOutThemeColors = undefined;
  c26 = undefined;
  c27 = undefined;
  c28 = undefined;
  c29 = undefined;
  pendingBadgeDisplayOrder = undefined;
  let pendingBadgeHiddenBadges;
  c32 = undefined;
  c33 = undefined;
  let displayProfile;
  let closure_35;
  let pendingAvatarSrc;
  let closure_37;
  let stateFromStores;
  let stateFromStoresArray;
  let badges;
  let catalogBadges;
  let c42;
  let c43;
  let closure_44;
  let closure_45;
  let str2;
  let str3;
  let str4;
  let hasCustomProfileTheme;
  let num2;
  let closure_51;
  let closure_52;
  c53 = undefined;
  measureTabsY = undefined;
  c55 = undefined;
  c56 = undefined;
  let errorMessage;
  let first3;
  let first4;
  let c60;
  let closure_61;
  let tmp = autoFocusElement;
  let tmp2 = initialTab;
  const tmp3 = autoFocusElement(initialTab[25])();
  let tmp4 = autoFocusElement(initialTab[26])();
  const formContainer = tmp4;
  let obj = currentUser(initialTab[27]);
  ProfileCustomizationNavigationStore = obj.useBioMaxLength({ location: "user_profile_edit_form" });
  let tmp6 = autoFocusElement(initialTab[28])();
  const tmp7 = c20();
  UserProfileSections = tmp7;
  let obj2 = currentUser(initialTab[11]);
  const animatedRef = obj2.useAnimatedRef();
  obj3 = currentUser(initialTab[11]);
  const sharedValue = obj3.useSharedValue(0);
  let tmp11 = flag2;
  const useSharedValue = currentUser(initialTab[11]).useSharedValue;
  const tmp10 = currentUser(initialTab[11]);
  if (flag2) {
    const tmp12 = UserProfileSections;
    tmp11 = initialTab === UserProfileSections.WIDGETS;
  }
  sharedValue1 = useSharedValue(tmp11);
  const obj4 = flag;
  ref1 = flag.useRef(null);
  ref2 = flag.useRef(null);
  ref3 = flag.useRef(null);
  const insets = tmp(tmp2[29])({ includeKeyboardHeight: true }).insets;
  const PX_16 = tmp(tmp2[13]).space.PX_16;
  ref4 = flag.useRef(null);
  let obj5 = { insets, inputs: items, scrollViewRef: animatedRef };
  let obj6 = { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } };
  items = [obj6, , , ];
  let obj7 = { ref: ref2, offset: { type: "toRef", ref: ref3, extraOffset: PX_16 } };
  items[1] = obj7;
  let obj8 = { ref: ref3, offset: obj9 };
  obj9 = { type: "toValue", value: tmp(tmp2[13]).space.PX_64 };
  let tmpResult = tmp(tmp2[30]);
  items[2] = obj8;
  let obj10 = { ref: ref4, offset: obj11 };
  obj11 = { type: "toValue", value: tmp(tmp2[13]).space.PX_80 };
  items[3] = obj10;
  onFocus = tmpResult(obj5).onFocus;
  let items1 = [onFocus];
  value = flag.useMemo(() => ({ focusedInputRef: ref4, onInputFocus: onFocus }), items1);
  let tmp19 = tmp(tmp2[31])();
  ({ errors, isSubmitting } = tmp19);
  ({ pendingAvatarDecoration: c18, pendingProfileEffect: c19, pendingProfileFrame: c20, pendingNameplate: c21, pendingThemeColors } = tmp19);
  ({ tryItOutAvatarDecoration: c23, tryItOutProfileEffect: c24, tryItOutThemeColors } = tmp19);
  ({ tryItOutDisplayNameStyles: c26, pendingGlobalName: c27, pendingPronouns: c28, pendingBio: c29, pendingBadgeDisplayOrder } = tmp19);
  pendingBadgeHiddenBadges = tmp19.pendingBadgeHiddenBadges;
  ({ pendingPrimaryGuildId: c32, pendingDisplayNameStyles: c33, pendingAvatar, pendingBanner, pendingAccentColor, tryItOutBanner, pendingLegacyUsernameDisabled } = tmp19);
  const tmp20 = tmp(tmp2[32])();
  const tmp5Result = currentUser(tmp2[33]);
  const guildAutomodProfileQuarantineErrors = tmp5Result.useGuildAutomodProfileQuarantineErrors();
  let str = currentUser.id;
  const tmpResult6 = tmp(tmp2[34]);
  if (str == null) {
    str = "";
  }
  const tmpResult1Result = tmpResult6(str);
  displayProfile = tmpResult1Result;
  const tmp5Result10 = currentUser(tmp2[35]);
  const customStatusActivity = tmp5Result10.useCustomStatusActivity();
  const tmp5Result11 = currentUser(tmp2[36]);
  closure_35 = "profile" === tmp5Result11.useCustomTypingIndicatorConfig("UserProfileEditForm").entryPoint;
  let obj12 = { userId: currentUser.id, image: pendingAvatar };
  const tmp5Result12 = currentUser(tmp2[37]);
  pendingAvatarSrc = tmp5Result12.getPendingAvatarSrc(obj12);
  const tmp26 = tmp(tmp2[38])(tmpResult1Result, pendingLegacyUsernameDisabled);
  closure_37 = tmp26;
  let items2 = [formContainer];
  const tmp5Result13 = currentUser(tmp2[39]);
  stateFromStores = tmp5Result13.useStateFromStores(items2, () => BadgeDirectoryStore.hasCatalogFor(currentUser.id));
  let items3 = [formContainer];
  const tmp5Result14 = currentUser(tmp2[39]);
  stateFromStoresArray = tmp5Result14.useStateFromStoresArray(items3, () => BadgeDirectoryStore.getBadges(currentUser.id));
  const items4 = [currentUser.id];
  const effect = obj4.useEffect(() => {
    const tmp2 = BadgeDirectoryStore.hasCatalogFor(currentUser.id) && !BadgeDirectoryStore.isCatalogStaleFor(currentUser.id);
    if (!tmp2) {
      const obj2 = BadgeDirectoryActionCreators;
      const badgeDirectory = obj2.fetchBadgeDirectory(tmp.id);
    }
  }, items4);
  const items5 = [tmp26, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  badges = obj4.useMemo(() => {
    const obj = PendingBadgeSettings;
    const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
    return obj.getPendingProfileBadges(closure_37, stateFromStoresArray, obj2);
  }, items5);
  const items6 = [stateFromStores, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  catalogBadges = obj4.useMemo(() => {
    let found = null;
    if (stateFromStores) {
      const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
      const obj = PendingBadgeSettings;
      const result = obj.applyPendingBadgeSettings(stateFromStoresArray, obj2);
      found = result.filter((owned) => owned.owned && !owned.hidden);
    }
    return found;
  }, items6);
  let someResult = !stateFromStores;
  if (stateFromStores) {
    someResult = stateFromStoresArray.some((owned) => owned.owned);
  }
  c42 = someResult;
  const tmpResult7 = tmp(tmp2[16]);
  let result = tmpResult7.canUsePremiumProfileCustomization(currentUser);
  c43 = result;
  const tmp5Result15 = currentUser(tmp2[42]);
  closure_44 = tmp5Result15.useHexagonCampaignPerkAvailability(ref1.DISPLAY_NAME_STYLE, "UserProfileEditForm");
  let tmp31 = !result && !tmp6;
  const tmp5Result16 = currentUser(tmp2[43]);
  const enabled = tmp5Result16.useTryItOutMobileRefreshConfig("UserProfileEditForm").enabled;
  closure_45 = tmp32;
  str2 = currentUser.globalName;
  if (str2 == null) {
    str2 = "";
  }
  str3 = undefined;
  if (tmpResult1Result != null) {
    str3 = tmpResult1Result.pronouns;
  }
  if (str3 == null) {
    str3 = "";
  }
  str4 = undefined;
  if (tmpResult1Result != null) {
    str4 = tmpResult1Result.bio;
  }
  if (str4 == null) {
    str4 = "";
  }
  let obj13 = { user: currentUser, displayProfile: tmpResult1Result, pendingThemeColors: tmp34, isPreview: flag };
  tmp34 = pendingThemeColors;
  const tmpResult8 = tmp(tmp2[44]);
  if (flag) {
    tmp34 = tryItOutThemeColors;
  }
  const tmpResult3Result = tmpResult8(obj13);
  const primaryColor = tmpResult3Result.primaryColor;
  hasCustomProfileTheme = tmp36;
  let obj14 = { backgroundColor: tmp5Result17.useUserProfileColors(tmpResult3Result).avatarBackground };
  ({ theme, secondaryColor } = tmpResult3Result);
  tmp5Result17 = currentUser(tmp2[23]);
  const tmp37 = tmp(tmp2[45])();
  const height = tmp37.height;
  let num = 0;
  ({ ref, onLayout, width } = tmp37);
  if (undefined !== height) {
    num = height;
  }
  const tmp38 = tmp(tmp2[46])(width);
  const sum = insets.bottom + tmp(tmp2[13]).space.PX_16;
  num2 = 0;
  if (tmp31) {
    num2 = 0;
    if (!(enabled && !result && !flag)) {
      num2 = animatedRef;
    }
  }
  const tmp40 = tmp(tmp2[47])(sharedValue, sum);
  closure_51 = tmp40;
  const isScrolledAboveTryItOutSection = tmp40.isScrolledAboveTryItOutSection;
  const items7 = [tryItOutThemeColors, sharedValue1, enabled, isScrolledAboveTryItOutSection];
  let c0;
  let c1;
  let c2;
  [tmp41, tmp42, tmp43, tmp44] = items7;
  const tmp5Result18 = currentUser(tmp2[11]);
  class UserProfileEditFormTsx1 {
    constructor() {
      value = _undefined.get();
      let tmp2 = !value;
      if (tmp2) {
        let value2 = !c1;
        if (c1) {
          value2 = _undefined2.get();
        }
        tmp2 = value2;
      }
      return tmp2;
    }
  }
  const items8 = [tmp42, tmp43, tmp44];
  UserProfileEditFormTsx1.__closure = items8;
  UserProfileEditFormTsx1.__workletHash = 15686158441315;
  UserProfileEditFormTsx1.__initData = tmp41;
  const derivedValue = tmp5Result18.useDerivedValue(UserProfileEditFormTsx1);
  closure_52 = tmp46;
  const tmpResult9 = tmp(tmp2[48]);
  if (enabled && !result && !flag) {
    onScroll = tmp40.onScroll;
  }
  const tmpResult4Result = tmpResult9(sharedValue, animatedRef, onScroll);
  ({ tabsAnchorRef: c53, measureTabsY } = tmpResult4Result);
  ({ tabsTranslateY: c55, handleTabsBarLayout: c56 } = tmpResult4Result);
  const items9 = [tmp46, tmp40, flag2, measureTabsY];
  ({ headerStyle, handleHeaderLayout, tabsBarHeight, scrollHandler } = tmpResult4Result);
  errorMessage = undefined;
  const callback = obj4.useCallback((arg0, arg1) => {
    const tmp = closure_52;
    if (tmp) {
      closure_51.onContentSizeChange(arg0, arg1);
    }
    const tmp6 = flag2;
    if (tmp6) {
      measureTabsY();
    }
  }, items9);
  if (errors != null) {
    const username = errors.username;
    if (username != null) {
      errorMessage = username[0];
    }
  }
  if (errorMessage == null) {
    const global_name = errors.global_name;
    let first1;
    if (global_name != null) {
      first1 = global_name[0];
    }
    errorMessage = first1;
  }
  if (errorMessage == null) {
    let first2;
    if (guildAutomodProfileQuarantineErrors != null) {
      const nick = guildAutomodProfileQuarantineErrors.nick;
      if (nick != null) {
        first2 = nick[0];
      }
    }
    errorMessage = first2;
  }
  const pronouns = errors.pronouns;
  first3 = undefined;
  if (pronouns != null) {
    first3 = pronouns[0];
  }
  const bio = errors.bio;
  first4 = undefined;
  if (bio != null) {
    first4 = bio[0];
  }
  let stringResult = null;
  if (Object.keys(errors).length > 0) {
    stringResult = null;
    if (null == first4) {
      let intl = tmp5(tmp2[22]).intl;
      stringResult = intl.string(tmp5(tmp2[22]).t["84MExs"]);
    }
  }
  c60 = stringResult;
  const field = ProfileCustomizationNavigationStore.useField("scrollPosition");
  let tmp59;
  const tmpResult10 = tmp(tmp2[49]);
  if (flag2) {
    tmp59 = tabsBarHeight;
  }
  closure_61 = tmpResult10(animatedRef, field, tmp59);
  let obj15 = { theme, primaryColor, secondaryColor, children: tmp61(tmp62, obj16) };
  obj16 = { ref, style: tmp4.container, onLayout, children: items10 };
  const ThemeContextProvider = tmp5(tmp2[66]).ThemeContextProvider;
  items10 = [onFocus(tmp(tmp2[67]), { gradientHeight: num, bannerHeight: tmp38 }), , ];
  let obj17 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: tmp64, onLayout: onScrollViewLayout, scrollEventThrottle: 16, stickyHeaderIndices: tmp66, stickyHeaderHiddenOnScroll: tmp47, keyboardShouldPersistTaps: str5, children: items11 };
  const tmp63 = c19;
  if (tmp32 && flag2) {
    tmp64 = callback;
  }
  onScrollViewLayout = undefined;
  if (tmp32 && flag2) {
    onScrollViewLayout = tmp40.onScrollViewLayout;
  }
  tmp66 = undefined;
  if (null != header && !flag2) {
    tmp66 = c18;
  }
  str5 = undefined;
  if (null != header) {
    str5 = "handled";
  }
  let obj18 = { style: tmp4.bounceOffset };
  items11 = [tmp60(tmp62, obj18), , , ];
  let tmp60Result = header;
  if (null != header) {
    tmp60Result = header;
    if (flag2) {
      let obj19 = { style: items12, onLayout: handleHeaderLayout, children: header };
      items12 = [tmp7.stickyHeader, headerStyle];
      tmp60Result = tmp60(tmp(tmp2[11]).View, obj19);
    }
  }
  items11[1] = tmp60Result;
  items11[2] = onFocus(pendingThemeColors, { user: currentUser, displayProfile: tmpResult1Result, pendingAvatarSrc, pendingBanner, pendingAccentColor, pendingThemeColors, tryItOutBanner, isTryItOut: flag, disabled: isSubmitting });
  let obj20 = { children: items14 };
  let obj21 = { style: items13, children: tmp60(tmp(tmp2[68]), obj22) };
  items13 = [, , , ];
  ({ avatarBackground: arr14[0], avatarPosition: arr14[1] } = tmp3);
  items13[2] = tmp4.avatarContainer;
  items13[3] = obj14;
  obj22 = { user: currentUser, disabled: isSubmitting, disableStatus: null != flag, statusStyle: obj14, isTryItOut: flag, autoStartEditFlow: autoFocusElement === ref4.AVATAR };
  items14 = [tmp60(tmp62, obj21), ];
  let obj23 = { style: items15, children: items16 };
  items15 = [, , ];
  ({ profileContentWrapper: arr16[0], profileContent: arr16[1] } = tmp3);
  items15[2] = { paddingTop: 0, paddingBottom: sum };
  let obj24 = { customStatusActivity, hasCustomProfileTheme: tmp36, style: tmp3.customStatusBubble, emojiOnlyStyle: tmp3.emojiOnlyCustomStatusBubble, editEnabled: true };
  items16 = [tmp60(tmp(tmp2[69]), obj24), ];
  let obj25 = {
    profileTheme: tmpResult3Result,
    children(containerBackground) {
      let Provider2;
      let fn;
      let intl;
      let intl2;
      let intl3;
      let obj19;
      let obj20;
      let obj25;
      let obj26;
      let obj27;
      let obj6;
      let tmp16;
      let tmp30;
      let tmp41;
      containerBackground = containerBackground.containerBackground;
      const containerBackground2 = containerBackground.containerBackground;
      const items = [formContainer.formContainer, , , ];
      let obj = flag2;
      const containerBorderColor = containerBackground.containerBorderColor;
      const tmp4 = formContainer;
      if (flag2) {
        obj = { marginTop: 0 };
      }
      let obj2 = { style: items, children: null };
      items[1] = obj;
      obj3 = { marginBottom: num2 };
      items[2] = obj3;
      items[3] = { backgroundColor: containerBackground2, borderColor: containerBorderColor, borderWidth: 1, borderRadius: nativeDefault.radii.md };
      let tmp9 = null;
      ({ backgroundColor: containerBackground2, borderColor: containerBorderColor, borderWidth: 1, borderRadius: nativeDefault.radii.md });
      if (null != children) {
        tmp9 = null;
        if ("" !== children) {
          const obj5 = { style: tmp4.errorContainer, children: onFocus(Text_Text.Text, obj6) };
          obj6 = { variant: "body-sm/semibold", color: "text-feedback-critical", children };
          tmp9 = onFocus(tmp3, obj5);
        }
      }
      const items1 = [tmp9, , , , , , , , , , , , ];
      const obj7 = {
        inputRef: ref1,
        label: intl.string(intl4.t["9AjdkD"]),
        errorMessage,
        value: tmp16,
        onFocus,
        onChange(globalName) {
          const obj = currentUser(initialTab[52]);
          const obj2 = { globalName };
          return obj.setPendingChanges(obj2);
        },
        placeholder: currentUser.toString(),
        maxLength,
        disabled: isSubmitting
      };
      const tmp6Result = UserProfileEditFormTextFieldDefault;
      intl = intl4.intl;
      tmp16 = c27;
      const tmp15 = c27;
      if (c27 == null) {
        tmp16 = str2;
      }
      items1[1] = onFocus(tmp6Result, obj7);
      let tmp19 = c43;
      if (!tmp19) {
        let tmp12Result;
        let tmp24;
        let tmp25;
        if (!flag) {
          tmp12Result = null;
          if (closure_44 !== ref2.HIDDEN) {
            const obj8 = { user: currentUser, availability: tmp21, disabled: isSubmitting };
            tmp12Result = tmp12(tmp6(16505), obj8);
          }
          tmp24 = tmp20;
          tmp25 = tmp20;
        }
        items1[2] = tmp12Result;
        const obj9 = {
          inputRef: ref2,
          label: intl2.string(intl4.t["+T3RI/"]),
          errorMessage: first3,
          value: tmp30,
          onFocus,
          onChange(pronouns) {
              const obj = currentUser(initialTab[52]);
              const obj2 = { pronouns };
              return obj.setPendingChanges(obj2);
            },
          maxLength: maxLength2,
          spellCheck: false,
          autoCorrect: false,
          disabled: isSubmitting
        };
        const tmp6Result5 = UserProfileEditFormTextFieldDefault;
        intl2 = tmp14(1113).intl;
        let tmp29 = c28;
        tmp30 = c28;
        if (c28 == null) {
          tmp30 = str3;
        }
        items1[3] = onFocus(tmp6Result5, obj9);
        let tmp12Result5 = !tmp25;
        if (tmp12Result5) {
          const obj10 = { badges, catalogBadges, ownsAnyBadge, autoOpen: autoFocusElement === ref4.BADGES };
          tmp12Result5 = tmp12(tmp6(16510), obj10);
        }
        items1[4] = tmp12Result5;
        const obj11 = {
          inputRef: ref3,
          label: intl3.string(intl4.t.ZzAR2Y),
          errorMessage: first4,
          value: tmp41,
          onFocus,
          onChange(bio) {
              const obj = currentUser(initialTab[52]);
              const obj2 = { bio };
              return obj.setPendingChanges(obj2);
            },
          autoFocus: autoFocusElement === ref4.BIO,
          maxLength,
          numberOfLines: 5,
          disabled: isSubmitting
        };
        const tmp6Result6 = UserProfileEditFormTextFieldDefault;
        intl3 = tmp14(1113).intl;
        tmp41 = c29;
        if (c29 == null) {
          tmp41 = str4;
        }
        items1[5] = onFocus(tmp6Result6, obj11);
        const obj12 = { user: currentUser, onProfileThemeColorsChanged: fn, pendingAvatarSrc, pendingThemeColors: tmp25 ? tryItOutThemeColors : pendingThemeColors, isTryItOut: tmp25 };
        const tmp6Result7 = UserProfileEditThemeDefault;
        if (tmp25) {
          fn = tmp14(8646).setTryItOutThemeColors;
        } else {
          fn = (themeColors) => {
            const obj = currentUser(initialTab[52]);
            const obj2 = { themeColors };
            return obj.setPendingChanges(obj2);
          };
        }
        items1[6] = onFocus(tmp6Result7, obj12);
        const obj13 = { user: currentUser, pendingAvatarDecoration: tmp25 ? c23 : c18, isTryItOut: tmp25 };
        items1[7] = onFocus(UserProfileAvatarDecorationEditButtonDefault, obj13);
        const obj14 = { user: currentUser, pendingProfileEffect: tmp25 ? c24 : c19, displayProfile, isTryItOut: tmp25 };
        items1[8] = onFocus(UserProfileEffectEditButtonDefault, obj14);
        const obj15 = { user: currentUser, pendingProfileFrame, displayProfile };
        items1[9] = onFocus(UserProfileFrameEditButtonDefault, obj15);
        const obj16 = { user: currentUser, pendingNameplate };
        items1[10] = onFocus(UserProfileNameplateEditButtonDefault, obj16);
        let tmp12Result6 = closure_35;
        if (tmp12Result6) {
          if (!tmp19) {
            tmp19 = tmp25;
          }
          tmp12Result6 = tmp19;
        }
        if (tmp12Result6) {
          const obj17 = { isTryItOut: tmp25 };
          tmp12Result6 = tmp12(tmp6(16532), obj17);
        }
        items1[11] = tmp12Result6;
        const obj18 = {
          ref(arg0) {
              return closure_1_61(ref3.GUILD_TAG, arg0);
            },
          children: onFocus(UserProfilePrimaryGuildEditButtonDefault, obj19)
        };
        obj19 = { user: currentUser, disabled: isSubmitting, tagStyle: obj20, pendingPrimaryGuildId };
        obj20 = { backgroundColor: containerBackground2 };
        items1[12] = onFocus(React3, obj18);
        obj2.children = items1;
        const items2 = [authStore4(React3, obj2), ];
        let tmp12Result7 = closure_45;
        if (tmp12Result7) {
          const obj21 = {
            currentUser,
            onLayout: closure_51.onTryItOutSectionLayout,
            onPreviewPremium() {
                  const obj = currentUser(initialTab[65]);
                  return obj.openPremiumTryItOutModal();
                }
          };
          tmp12Result7 = tmp12(tmp6(16533), obj21);
        }
        const obj22 = { children: items2 };
        items2[1] = tmp12Result7;
        const tmpResult = authStore4(authStore3, obj22);
        const obj23 = { user: currentUser, displayName: tmp15, badges, catalogBadges, pronouns: tmp29, badgeContainerBackground: containerBackground, displayNameAccessibilityRole: "header", canOpenBadgeDirectory: !tmp24, pendingDisplayNameStyles: tmp24 ? c26 : c33 };
        const tmp6Result8 = UserProfilePrimaryInfoDefault;
        if (tmp29 == null) {
          tmp29 = str3;
        }
        const items3 = [onFocus(tmp6Result8, obj23), ];
        let tmp12Result8 = tmpResult;
        if (flag2) {
          const obj24 = { value: tmpResult, children: onFocus(Provider2, obj25) };
          const Provider = tmp6(16534).Provider;
          obj25 = { value, children: onFocus(React3, obj26) };
          obj26 = { ref, style: tabsAnchor.tabsAnchor, onLayout: measureTabsY, children: onFocus(UserProfileEditFormTabsDefault, obj27) };
          Provider2 = tmp6(14857).Provider;
          obj27 = { userId: currentUser.id, initialTab, containerBackground, hasCustomProfileTheme, scrollPosition: sharedValue, scrollViewRef: animatedRef, isBoardTabOnScreen: sharedValue1, stickyTranslateY, onStickyTabsLayout };
          tmp12Result8 = tmp12(Provider, obj24);
        }
        const obj28 = { children: items3 };
        items3[1] = tmp12Result8;
        return authStore4(authStore3, obj28);
      }
      const obj29 = { user: currentUser, isTryItOut: flag };
      tmp12Result = tmp12(tmp6(16494), obj29);
      tmp24 = flag;
      tmp25 = flag;
    }
  };
  items16[1] = onFocus(c23, obj25);
  items14[1] = isSubmitting(flag2, obj23);
  items11[3] = isSubmitting(flag2, obj20);
  items10[1] = isSubmitting(tmp63, obj17);
  if (tmp31) {
    let tmp60Result2;
    if (enabled) {
      let obj26 = {
        isVisible: derivedValue,
        onPreviewPremium() {
              const obj = currentUser(initialTab[65]);
              return obj.openPremiumTryItOutModal();
            }
      };
      tmp60Result2 = tmp60(tmp(tmp2[74]), obj26);
    } else {
      let obj27 = { isTryItOut: flag, isVisible: derivedValue };
      tmp60Result2 = tmp60(tmp5(tmp2[75]).UserProfilePremiumUpsellCard, obj27);
    }
    tmp31 = tmp60Result2;
  }
  items10[2] = tmp31;
  return onFocus(ThemeContextProvider, obj15);
}
({ View: closure_4, ScrollView } = react_native);
let ProfileCustomizationNavigationStore = ProfileCustomizationNavigationStore_mod;
let UserProfileSections = Constants3.UserProfileSections;
const FLOATING_UPSELL_HEIGHT = Constants2.FLOATING_UPSELL_HEIGHT;
({ DISPLAY_NAME_MAX_LENGTH: c9, PRONOUNS_MAX_LENGTH: c10 } = Constants);
({ HexagonCampaignPerk: unpackModuleId, HexagonCampaignPerkAvailability: closure_12 } = HexagonCampaignConstants);
let closure_13 = UserSettingsConstants.ProfileCustomizationScrollPositions;
let closure_14 = UserProfileEditConstants.UserProfileEditAutoFocusElement;
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = Fragment);
let closure_18 = [1];
let closure_19 = module_1658.createAnimatedComponent(ScrollView);
let obj = { stickyHeader: { zIndex: 2 }, tabsAnchor: obj2 };
obj2 = { marginTop: nativeDefault.space.PX_12 };
let closure_20 = createStyles.createStyles(obj);
let obj3 = { assetOrigin: ProfilePendingImageTypes.AssetOriginTypes.NEW_ASSET, imageUri: AssetRegistryDefault, staticImageUri: AssetRegistryDefault, description: "", originalAsset: "backgroundColor" };
let closure_25 = { code: "(function UserProfileEditFormTsx1(){let[isBoardTabOnScreen,isTryItOutMobileRefreshEnabled,isScrolledAboveTryItOutSection]=this.__closure;if(isBoardTabOnScreen.get()){return false;}if(isTryItOutMobileRefreshEnabled){return isScrolledAboveTryItOutSection.get();}return true;})" };
let result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditForm.tsx");

export default function UserProfileEditForm(isTryItOut) {
  let tmp2Result;
  let flag = isTryItOut.isTryItOut;
  if (flag === undefined) {
    flag = false;
  }
  const merged = Object.assign(isTryItOut, Object.assign({ isTryItOut: 0 }));
  if (flag) {
    const obj2 = { isTryItOut: true };
    const merged1 = Object.assign(merged);
    tmp2Result = tmp2(UserProfileEditFormContent, obj2);
  } else {
    const obj = {};
    const merged2 = Object.assign(merged);
    tmp2Result = tmp2(MainUserProfileEditForm, obj);
  }
  return tmp2Result;
};
