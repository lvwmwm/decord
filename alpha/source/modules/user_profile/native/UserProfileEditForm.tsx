// Module ID: 16418
// Function ID: 16419
// Name: UserProfileEditForm
// Dependencies: [19, 17, 8857, 10283, 7685, 1071, 5243, 1081, 16419, 21, 1658, 5218, 575, 7327, 16420, 2178, 7634, 7661, 16309, 8673, 16325, 1113, 8745, 14808, 8836, 16327, 8669, 6961, 7320, 11338, 16338, 10335, 12347, 8760, 8837, 12780, 8676, 8841, 504, 8862, 15684, 5248, 15079, 8834, 8828, 15501, 16421, 16345, 16358, 5736, 16359, 8671, 16422, 16433, 16438, 16444, 8674, 16446, 16447, 16451, 16455, 16460, 16360, 16461, 16370, 5279, 15504, 16328, 14596, 14609, 16462, 14791, 16463, 16466, 16467, 2]
// Exports: default

// Module 16418 (UserProfileEditForm)
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import intl4 from "intl" /* 1113 */;
import PremiumUtilsDefault from "PremiumUtils" /* 2178 */;
import Text_Text from "Text/Text" /* 5736 */;
import ProfilePendingImageTypes from "ProfilePendingImageTypes" /* 7327 */;
import useAnalyticsLocationsDefault from "useAnalyticsLocations" /* 7634 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7661 */;
import Constants2 from "Constants" /* 7685 */;
import ProfileCustomizationUtils from "ProfileCustomizationUtils" /* 8673 */;
import useUserProfileColors from "useUserProfileColors" /* 8745 */;
import BadgeDirectoryActionCreators from "BadgeDirectoryActionCreators" /* 8862 */;
import UserProfilePrimaryInfoDefault from "UserProfilePrimaryInfo" /* 14609 */;
import MobileWidgetEditingExperiment from "MobileWidgetEditingExperiment" /* 14808 */;
import PendingBadgeSettings from "PendingBadgeSettings" /* 15684 */;
import useOpenChangeBannerActionSheetDefault from "useOpenChangeBannerActionSheet" /* 16309 */;
import UserProfileEditFormTextFieldDefault from "UserProfileEditFormTextField" /* 16359 */;
import UserProfilePrimaryGuildEditButtonDefault from "UserProfilePrimaryGuildEditButton" /* 16360 */;
import UserProfileEditConstants from "UserProfileEditConstants" /* 16419 */;
import AssetRegistryDefault from "AssetRegistry" /* 16420 */;
import UserProfileEditThemeDefault from "UserProfileEditTheme" /* 16444 */;
import UserProfileAvatarDecorationEditButtonDefault from "UserProfileAvatarDecorationEditButton" /* 16446 */;
import UserProfileEffectEditButtonDefault from "UserProfileEffectEditButton" /* 16447 */;
import UserProfileFrameEditButtonDefault from "UserProfileFrameEditButton" /* 16451 */;
import UserProfileNameplateEditButtonDefault from "UserProfileNameplateEditButton" /* 16455 */;
import UserProfileEditFormTabsDefault from "UserProfileEditFormTabs" /* 16463 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import BadgeDirectoryStore from "BadgeDirectoryStore" /* 8857 */;
import ProfileCustomizationNavigationStore_mod from "ProfileCustomizationNavigationStore" /* 10283 */;
import Constants from "Constants" /* 1071 */;
import HexagonCampaignConstants from "HexagonCampaignConstants" /* 5243 */;
import Fragment from "Fragment" /* 21 */;
import module_1658 from "module_1658" /* 1658 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let ScrollView;
let c10;
let c9;
let closure_14;
let closure_15;
let closure_16;
let closure_4;
let metroImportAll;
let obj2;
let tmp2;
let unpackModuleId;
const UserProfileEditBannerButtonDefault = tmp2(16325);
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
  obj3 = { value: analyticsLocations, children: gesture(tmp2Result, obj4) };
  const tmp6Result = tmp6(obj2);
  const AnalyticsLocationProvider = tmp7(7634).AnalyticsLocationProvider;
  let banner1;
  obj4 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: 12, showProfilePreviewButton: canUseCollectiblesResult, onPressEdit: tmp6Result, editButtonAccessibilityLabel: intl.string(intl4.t.VqsHy0), editDisabled: disabled };
  tmp2Result = UserProfileEditBannerButtonDefault;
  if (displayProfile != null) {
    banner1 = displayProfile.banner;
  }
  intl = tmp7(1113).intl;
  return gesture(AnalyticsLocationProvider, obj3);
}
function ProfileThemeContainerColors(arg0) {
  let children;
  let profileTheme;
  ({ profileTheme, children } = arg0);
  const obj = useUserProfileColors;
  const userProfileColors = obj.useUserProfileColors(profileTheme);
  const obj2 = { children: children(obj3) };
  obj3 = { containerBackground: userProfileColors.containerBackground, containerBorderColor: userProfileColors.containerBorderColor };
  return gesture(closure_15, obj2);
}
function MainUserProfileEditForm(arg0) {
  let isMobileWidgetEditingEnabled;
  const obj2 = { isWidgetEditingEnabled: isMobileWidgetEditingEnabled };
  const obj = MobileWidgetEditingExperiment;
  isMobileWidgetEditingEnabled = obj.useIsMobileWidgetEditingEnabled("UserProfileEditForm");
  const merged = Object.assign(arg0);
  return gesture(UserProfileEditFormContent, obj2);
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
  let c52;
  let c54;
  let c55;
  let children;
  let handleHeaderLayout;
  let header;
  let headerStyle;
  let initialTab;
  let isSubmitting;
  let isTryItOut;
  let items;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items15;
  let items16;
  let measureTabsY;
  let obj10;
  let obj12;
  let obj18;
  let obj24;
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
  let tabsBarHeight;
  let theme;
  let tmp31;
  let tmp39;
  let tmp40;
  let tmp41;
  let tmp5Result15;
  let tmp61;
  let tmp63;
  let tryItOutBanner;
  let tryItOutThemeColors;
  let width;
  currentUser = currentUser.currentUser;
  ({ header, autoFocusElement } = currentUser);
  ({ initialTab: dependencyMap, isTryItOut } = currentUser);
  if (isTryItOut === undefined) {
    isTryItOut = false;
  }
  let flag = currentUser.isWidgetEditingEnabled;
  if (flag === undefined) {
    flag = false;
  }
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
  let closure_50;
  flag = undefined;
  c52 = undefined;
  measureTabsY = undefined;
  c54 = undefined;
  c55 = undefined;
  let errorMessage;
  let first3;
  let first4;
  let c59;
  let closure_60;
  let tmp = autoFocusElement;
  let tmp2 = dependencyMap;
  const tmp3 = autoFocusElement(8836)();
  let tmp4 = autoFocusElement(16327)();
  const formContainer = tmp4;
  let obj = currentUser(8669);
  ProfileCustomizationNavigationStore = obj.useBioMaxLength({ location: "user_profile_edit_form" });
  let tmp6 = autoFocusElement(6961)();
  const tmp7 = c19();
  const tabsAnchor = tmp7;
  let obj2 = currentUser(1658);
  const animatedRef = obj2.useAnimatedRef();
  obj3 = currentUser(1658);
  const sharedValue = obj3.useSharedValue(0);
  let obj4 = currentUser(1658);
  const sharedValue1 = obj4.useSharedValue(false);
  let obj5 = isTryItOut;
  const ref1 = isTryItOut.useRef(null);
  const ref2 = isTryItOut.useRef(null);
  const ref3 = isTryItOut.useRef(null);
  const insets = autoFocusElement(7320)({ includeKeyboardHeight: true }).insets;
  const PX_16 = autoFocusElement(575).space.PX_16;
  const ref4 = isTryItOut.useRef(null);
  let obj6 = { insets, inputs: items, scrollViewRef: animatedRef };
  let obj7 = { ref: ref1, offset: { type: "toRef", ref: ref2, extraOffset: PX_16 } };
  items = [obj7, , , ];
  let obj8 = { ref: ref2, offset: { type: "toRef", ref: ref3, extraOffset: PX_16 } };
  items[1] = obj8;
  let obj9 = { ref: ref3, offset: obj10 };
  obj10 = { type: "toValue", value: autoFocusElement(575).space.PX_64 };
  let tmp15 = autoFocusElement(11338);
  items[2] = obj9;
  let obj11 = { ref: ref4, offset: obj12 };
  obj12 = { type: "toValue", value: autoFocusElement(575).space.PX_80 };
  items[3] = obj11;
  const onFocus = tmp15(obj6).onFocus;
  let items1 = [onFocus];
  let value = isTryItOut.useMemo(() => ({ focusedInputRef: ref4, onInputFocus: onFocus }), items1);
  let tmp16 = autoFocusElement(16338)();
  ({ errors, isSubmitting } = tmp16);
  ({ pendingAvatarDecoration: c18, pendingProfileEffect: c19, pendingProfileFrame: c20, pendingNameplate: c21, pendingThemeColors } = tmp16);
  ({ tryItOutAvatarDecoration: c23, tryItOutProfileEffect: c24, tryItOutThemeColors } = tmp16);
  ({ tryItOutDisplayNameStyles: c26, pendingGlobalName: c27, pendingPronouns: c28, pendingBio: c29, pendingBadgeDisplayOrder } = tmp16);
  const pendingBadgeHiddenBadges = tmp16.pendingBadgeHiddenBadges;
  ({ pendingPrimaryGuildId: c32, pendingDisplayNameStyles: c33, pendingAvatar, pendingBanner, pendingAccentColor, tryItOutBanner, pendingLegacyUsernameDisabled } = tmp16);
  autoFocusElement(10335)();
  let obj13 = currentUser(12347);
  const guildAutomodProfileQuarantineErrors = obj13.useGuildAutomodProfileQuarantineErrors();
  let str = currentUser.id;
  let tmp19 = autoFocusElement(8760);
  if (str == null) {
    str = "";
  }
  const tmp19Result = tmp19(str);
  displayProfile = tmp19Result;
  const tmp5Result = currentUser(8837);
  const customStatusActivity = tmp5Result.useCustomStatusActivity();
  const tmp5Result9 = currentUser(12780);
  closure_35 = "profile" === tmp5Result9.useCustomTypingIndicatorConfig("UserProfileEditForm").entryPoint;
  let obj14 = { userId: currentUser.id, image: pendingAvatar };
  const tmp5Result10 = currentUser(8676);
  pendingAvatarSrc = tmp5Result10.getPendingAvatarSrc(obj14);
  const tmp23 = tmp(8841)(tmp19Result, pendingLegacyUsernameDisabled);
  closure_37 = tmp23;
  let items2 = [formContainer];
  const tmp5Result11 = currentUser(504);
  stateFromStores = tmp5Result11.useStateFromStores(items2, () => BadgeDirectoryStore.hasCatalogFor(currentUser.id));
  let items3 = [formContainer];
  const tmp5Result12 = currentUser(504);
  stateFromStoresArray = tmp5Result12.useStateFromStoresArray(items3, () => BadgeDirectoryStore.getBadges(currentUser.id));
  const items4 = [currentUser.id];
  const effect = obj5.useEffect(() => {
    const tmp2 = BadgeDirectoryStore.hasCatalogFor(currentUser.id) && !BadgeDirectoryStore.isCatalogStaleFor(currentUser.id);
    if (!tmp2) {
      const obj2 = BadgeDirectoryActionCreators;
      const badgeDirectory = obj2.fetchBadgeDirectory(tmp.id);
    }
  }, items4);
  const items5 = [tmp23, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  badges = obj5.useMemo(() => {
    const obj = PendingBadgeSettings;
    const obj2 = { pendingBadgeDisplayOrder, pendingBadgeHiddenBadges };
    return obj.getPendingProfileBadges(closure_37, stateFromStoresArray, obj2);
  }, items5);
  const items6 = [stateFromStores, stateFromStoresArray, pendingBadgeDisplayOrder, pendingBadgeHiddenBadges];
  catalogBadges = obj5.useMemo(() => {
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
  let tmpResult = tmp(2178);
  let result = tmpResult.canUsePremiumProfileCustomization(currentUser);
  c43 = result;
  const tmp5Result13 = currentUser(5248);
  closure_44 = tmp5Result13.useHexagonCampaignPerkAvailability(sharedValue1.DISPLAY_NAME_STYLE, "UserProfileEditForm");
  let tmp28 = !result && !tmp6;
  const tmp5Result14 = currentUser(15079);
  const enabled = tmp5Result14.useTryItOutMobileRefreshConfig("UserProfileEditForm").enabled;
  let tmp29 = enabled && !result && !isTryItOut;
  closure_45 = tmp29;
  str2 = currentUser.globalName;
  if (str2 == null) {
    str2 = "";
  }
  str3 = undefined;
  if (tmp19Result != null) {
    str3 = tmp19Result.pronouns;
  }
  if (str3 == null) {
    str3 = "";
  }
  str4 = undefined;
  if (tmp19Result != null) {
    str4 = tmp19Result.bio;
  }
  if (str4 == null) {
    str4 = "";
  }
  let obj15 = { user: currentUser, displayProfile: tmp19Result, pendingThemeColors: tmp31, isPreview: isTryItOut };
  tmp31 = pendingThemeColors;
  const tmpResult4 = tmp(8834);
  if (isTryItOut) {
    tmp31 = tryItOutThemeColors;
  }
  const tmpResult1Result = tmpResult4(obj15);
  const primaryColor = tmpResult1Result.primaryColor;
  hasCustomProfileTheme = tmp33;
  let obj16 = { backgroundColor: tmp5Result15.useUserProfileColors(tmpResult1Result).avatarBackground };
  ({ theme, secondaryColor } = tmpResult1Result);
  tmp5Result15 = currentUser(8745);
  const tmp34 = tmp(8828)();
  const height = tmp34.height;
  let num = 0;
  ({ ref, onLayout, width } = tmp34);
  if (undefined !== height) {
    num = height;
  }
  let num2 = 0;
  const bottom = insets.bottom;
  const tmp35 = tmp(15501)(width);
  if (tmp28) {
    num2 = 0;
    if (!tmp29) {
      num2 = tabsAnchor;
    }
  }
  const sum = bottom + num2;
  const sum1 = sum + tmp(575).space.PX_16;
  const tmp38 = tmp(16421)(sharedValue, sum1);
  closure_50 = tmp38;
  const isScrolledAboveTryItOutSection = tmp38.isScrolledAboveTryItOutSection;
  const items7 = [c24, isScrolledAboveTryItOutSection, sharedValue1];
  let c0;
  let c1;
  [tmp39, tmp40, tmp41] = items7;
  const tmp5Result16 = currentUser(1658);
  class UserProfileEditFormTsx1 {
    constructor() {
      value = _undefined.get() && !_undefined2.get();
      return value;
    }
  }
  const items8 = [tmp40, tmp41];
  UserProfileEditFormTsx1.__closure = items8;
  UserProfileEditFormTsx1.__workletHash = 15732737689317;
  UserProfileEditFormTsx1.__initData = tmp39;
  let tmp43 = tmp29;
  const derivedValue = tmp5Result16.useDerivedValue(UserProfileEditFormTsx1);
  if (tmp29) {
    tmp43 = flag;
  }
  flag = tmp43;
  const tmpResult5 = tmp(16345);
  if (tmp29) {
    onScroll = tmp38.onScroll;
  }
  const tmpResult2Result = tmpResult5(sharedValue, animatedRef, onScroll);
  ({ tabsAnchorRef: c52, measureTabsY } = tmpResult2Result);
  ({ tabsTranslateY: c54, handleTabsBarLayout: c55 } = tmpResult2Result);
  const items9 = [tmp43, tmp38, flag, measureTabsY];
  ({ headerStyle, handleHeaderLayout, tabsBarHeight, scrollHandler } = tmpResult2Result);
  errorMessage = undefined;
  const callback = obj5.useCallback((arg0, arg1) => {
    const tmp = flag;
    if (tmp) {
      closure_50.onContentSizeChange(arg0, arg1);
    }
    const tmp6 = flag;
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
      let intl = tmp5(1113).intl;
      stringResult = intl.string(tmp5(1113).t["84MExs"]);
    }
  }
  c59 = stringResult;
  const field = ProfileCustomizationNavigationStore.useField("scrollPosition");
  let tmp56;
  const tmpResult6 = tmp(16358);
  if (flag) {
    tmp56 = tabsBarHeight;
  }
  closure_60 = tmpResult6(animatedRef, field, tmp56);
  let obj17 = { theme, primaryColor, secondaryColor, children: value(tmp59, obj18) };
  obj18 = { ref, style: tmp4.container, onLayout, children: items10 };
  const ThemeContextProvider = tmp5(5279).ThemeContextProvider;
  items10 = [ref4(tmp(15504), { gradientHeight: num, bannerHeight: tmp35 }), , ];
  let obj19 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: tmp61, onLayout: onScrollViewLayout, scrollEventThrottle: 16, stickyHeaderIndices: tmp63, stickyHeaderHiddenOnScroll: tmp44, keyboardShouldPersistTaps: str5, children: items11 };
  const tmp60 = c18;
  if (tmp43) {
    tmp61 = callback;
  }
  onScrollViewLayout = undefined;
  if (tmp43) {
    onScrollViewLayout = tmp38.onScrollViewLayout;
  }
  tmp63 = undefined;
  if (null != header && !flag) {
    tmp63 = isSubmitting;
  }
  str5 = undefined;
  if (null != header) {
    str5 = "handled";
  }
  let obj20 = { style: tmp4.bounceOffset };
  items11 = [tmp57(tmp59, obj20), , , ];
  let tmp57Result = header;
  if (null != header) {
    tmp57Result = header;
    if (flag) {
      let obj21 = { style: items12, onLayout: handleHeaderLayout, children: header };
      items12 = [tmp7.stickyHeader, headerStyle];
      tmp57Result = tmp57(tmp(1658).View, obj21);
    }
  }
  items11[1] = tmp57Result;
  items11[2] = ref4(c21, { user: currentUser, displayProfile: tmp19Result, pendingAvatarSrc, pendingBanner, pendingAccentColor, pendingThemeColors, tryItOutBanner, isTryItOut, disabled: isSubmitting });
  let obj22 = { children: items14 };
  let obj23 = { style: items13, children: tmp57(tmp(16328), obj24) };
  items13 = [, , , ];
  ({ avatarBackground: arr14[0], avatarPosition: arr14[1] } = tmp3);
  items13[2] = tmp4.avatarContainer;
  items13[3] = obj16;
  obj24 = { user: currentUser, disabled: isSubmitting, disableStatus: null != isTryItOut, statusStyle: obj16, isTryItOut, autoStartEditFlow: autoFocusElement === ref3.AVATAR };
  items14 = [tmp57(tmp59, obj23), ];
  let obj25 = { style: items15, children: items16 };
  items15 = [, , ];
  ({ profileContentWrapper: arr16[0], profileContent: arr16[1] } = tmp3);
  items15[2] = { paddingTop: 0, paddingBottom: sum1 };
  let obj26 = { customStatusActivity, hasCustomProfileTheme: tmp33, style: tmp3.customStatusBubble, emojiOnlyStyle: tmp3.emojiOnlyCustomStatusBubble, editEnabled: true };
  items16 = [tmp57(tmp(14596), obj26), ];
  let obj27 = {
    profileTheme: tmpResult1Result,
    children(containerBackground) {
      let Provider2;
      let fn;
      let intl;
      let intl2;
      let intl3;
      let obj18;
      let obj19;
      let obj24;
      let obj25;
      let obj26;
      let obj5;
      let tmp16;
      let tmp30;
      let tmp41;
      containerBackground = containerBackground.containerBackground;
      const containerBackground2 = containerBackground.containerBackground;
      const items = [formContainer.formContainer, , ];
      let obj = flag;
      const containerBorderColor = containerBackground.containerBorderColor;
      const tmp4 = formContainer;
      if (flag) {
        obj = { marginTop: 0 };
      }
      let obj2 = { style: items, children: null };
      items[1] = obj;
      items[2] = { backgroundColor: containerBackground2, borderColor: containerBorderColor, borderWidth: 1, borderRadius: nativeDefault.radii.md };
      let tmp9 = null;
      ({ backgroundColor: containerBackground2, borderColor: containerBorderColor, borderWidth: 1, borderRadius: nativeDefault.radii.md });
      if (null != children) {
        tmp9 = null;
        if ("" !== children) {
          const obj4 = { style: tmp4.errorContainer, children: gesture(Text_Text.Text, obj5) };
          obj5 = { variant: "body-sm/semibold", color: "text-feedback-critical", children };
          tmp9 = gesture(tmp3, obj4);
        }
      }
      const items1 = [tmp9, , , , , , , , , , , , ];
      const obj6 = {
        inputRef: ref1,
        label: intl.string(intl4.t["9AjdkD"]),
        errorMessage,
        value: tmp16,
        onFocus,
        onChange(globalName) {
          const obj = currentUser(initialTab[51]);
          const obj2 = { globalName };
          return obj.setPendingChanges(obj2);
        },
        placeholder: currentUser.toString(),
        maxLength: metroImportAll,
        disabled: isSubmitting
      };
      const tmp6Result = UserProfileEditFormTextFieldDefault;
      intl = intl4.intl;
      tmp16 = c27;
      const tmp15 = c27;
      if (c27 == null) {
        tmp16 = str2;
      }
      items1[1] = gesture(tmp6Result, obj6);
      let tmp19 = c43;
      if (!tmp19) {
        let tmp12Result;
        let tmp24;
        let tmp25;
        if (!isTryItOut) {
          tmp12Result = null;
          if (closure_44 !== unpackModuleId.HIDDEN) {
            const obj7 = { user: currentUser, availability: tmp21, disabled: isSubmitting };
            tmp12Result = tmp12(tmp6(16433), obj7);
          }
          tmp24 = tmp20;
          tmp25 = tmp20;
        }
        items1[2] = tmp12Result;
        const obj8 = {
          inputRef: ref2,
          label: intl2.string(intl4.t["+T3RI/"]),
          errorMessage: first3,
          value: tmp30,
          onFocus,
          onChange(pronouns) {
              const obj = currentUser(initialTab[51]);
              const obj2 = { pronouns };
              return obj.setPendingChanges(obj2);
            },
          maxLength,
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
        items1[3] = gesture(tmp6Result5, obj8);
        let tmp12Result5 = !tmp25;
        if (tmp12Result5) {
          const obj9 = { badges, catalogBadges, ownsAnyBadge, autoOpen: autoFocusElement === ref3.BADGES };
          tmp12Result5 = tmp12(tmp6(16438), obj9);
        }
        items1[4] = tmp12Result5;
        const obj10 = {
          inputRef: ref3,
          label: intl3.string(intl4.t.ZzAR2Y),
          errorMessage: first4,
          value: tmp41,
          onFocus,
          onChange(bio) {
              const obj = currentUser(initialTab[51]);
              const obj2 = { bio };
              return obj.setPendingChanges(obj2);
            },
          autoFocus: autoFocusElement === ref3.BIO,
          maxLength: metroImportAll,
          numberOfLines: 5,
          disabled: isSubmitting
        };
        const tmp6Result6 = UserProfileEditFormTextFieldDefault;
        intl3 = tmp14(1113).intl;
        tmp41 = c29;
        if (c29 == null) {
          tmp41 = str4;
        }
        items1[5] = gesture(tmp6Result6, obj10);
        const obj11 = { user: currentUser, onProfileThemeColorsChanged: fn, pendingAvatarSrc, pendingThemeColors: tmp25 ? tryItOutThemeColors : pendingThemeColors, isTryItOut: tmp25 };
        const tmp6Result7 = UserProfileEditThemeDefault;
        if (tmp25) {
          fn = tmp14(8674).setTryItOutThemeColors;
        } else {
          fn = (themeColors) => {
            const obj = currentUser(initialTab[51]);
            const obj2 = { themeColors };
            return obj.setPendingChanges(obj2);
          };
        }
        items1[6] = gesture(tmp6Result7, obj11);
        const obj12 = { user: currentUser, pendingAvatarDecoration: tmp25 ? c23 : c18, isTryItOut: tmp25 };
        items1[7] = gesture(UserProfileAvatarDecorationEditButtonDefault, obj12);
        const obj13 = { user: currentUser, pendingProfileEffect: tmp25 ? c24 : c19, displayProfile, isTryItOut: tmp25 };
        items1[8] = gesture(UserProfileEffectEditButtonDefault, obj13);
        const obj14 = { user: currentUser, pendingProfileFrame, displayProfile };
        items1[9] = gesture(UserProfileFrameEditButtonDefault, obj14);
        const obj15 = { user: currentUser, pendingNameplate };
        items1[10] = gesture(UserProfileNameplateEditButtonDefault, obj15);
        let tmp12Result6 = closure_35;
        if (tmp12Result6) {
          if (!tmp19) {
            tmp19 = tmp25;
          }
          tmp12Result6 = tmp19;
        }
        if (tmp12Result6) {
          const obj16 = { isTryItOut: tmp25 };
          tmp12Result6 = tmp12(tmp6(16460), obj16);
        }
        items1[11] = tmp12Result6;
        const obj17 = {
          ref(arg0) {
              return closure_1_60(ref2.GUILD_TAG, arg0);
            },
          children: gesture(UserProfilePrimaryGuildEditButtonDefault, obj18)
        };
        obj18 = { user: currentUser, disabled: isSubmitting, tagStyle: obj19, pendingPrimaryGuildId };
        obj19 = { backgroundColor: containerBackground2 };
        items1[12] = gesture(React3, obj17);
        obj2.children = items1;
        const items2 = [authStore3(React3, obj2), ];
        let tmp12Result7 = closure_45;
        if (tmp12Result7) {
          const obj20 = {
            currentUser,
            onLayout: closure_50.onTryItOutSectionLayout,
            onPreviewPremium() {
                  const obj = currentUser(initialTab[64]);
                  return obj.openPremiumTryItOutModal();
                }
          };
          tmp12Result7 = tmp12(tmp6(16461), obj20);
        }
        const obj21 = { children: items2 };
        items2[1] = tmp12Result7;
        const tmpResult = authStore3(closure_15, obj21);
        const obj22 = { user: currentUser, displayName: tmp15, badges, catalogBadges, pronouns: tmp29, badgeContainerBackground: containerBackground, displayNameAccessibilityRole: "header", canOpenBadgeDirectory: !tmp24, pendingDisplayNameStyles: tmp24 ? c26 : c33 };
        const tmp6Result8 = UserProfilePrimaryInfoDefault;
        if (tmp29 == null) {
          tmp29 = str3;
        }
        const items3 = [gesture(tmp6Result8, obj22), ];
        let tmp12Result8 = tmpResult;
        if (flag) {
          const obj23 = { value: tmpResult, children: gesture(Provider2, obj24) };
          const Provider = tmp6(16462).Provider;
          obj24 = { value, children: gesture(React3, obj25) };
          obj25 = { ref, style: tabsAnchor.tabsAnchor, onLayout: measureTabsY, children: gesture(UserProfileEditFormTabsDefault, obj26) };
          Provider2 = tmp6(14791).Provider;
          obj26 = { userId: currentUser.id, initialTab: dependencyMap, containerBackground, hasCustomProfileTheme, scrollPosition: sharedValue, scrollViewRef: animatedRef, isBoardTabOnScreen: sharedValue1, stickyTranslateY, onStickyTabsLayout };
          tmp12Result8 = tmp12(Provider, obj23);
        }
        const obj27 = { children: items3 };
        items3[1] = tmp12Result8;
        return authStore3(closure_15, obj27);
      }
      const obj28 = { user: currentUser, isTryItOut };
      tmp12Result = tmp12(tmp6(16422), obj28);
      tmp24 = isTryItOut;
      tmp25 = isTryItOut;
    }
  };
  items16[1] = ref4(pendingThemeColors, obj27);
  items14[1] = value(flag, obj25);
  items11[3] = value(flag, obj22);
  items10[1] = value(tmp60, obj19);
  if (tmp28) {
    let tmp57Result2;
    if (enabled) {
      let obj28 = {
        isVisible: derivedValue,
        onPreviewPremium() {
              const obj = currentUser(dependencyMap[64]);
              return obj.openPremiumTryItOutModal();
            }
      };
      tmp57Result2 = tmp57(tmp(16466), obj28);
    } else {
      const obj29 = { isTryItOut };
      tmp57Result2 = tmp57(tmp5(16467).UserProfilePremiumUpsellCard, obj29);
    }
    tmp28 = tmp57Result2;
  }
  items10[2] = tmp28;
  return ref4(ThemeContextProvider, obj17);
}
({ View: closure_4, ScrollView } = react_native);
let ProfileCustomizationNavigationStore = ProfileCustomizationNavigationStore_mod;
const FLOATING_UPSELL_HEIGHT = Constants2.FLOATING_UPSELL_HEIGHT;
({ DISPLAY_NAME_MAX_LENGTH: metroImportAll, PRONOUNS_MAX_LENGTH: c9 } = Constants);
({ HexagonCampaignPerk: c10, HexagonCampaignPerkAvailability: unpackModuleId } = HexagonCampaignConstants);
let closure_12 = UserSettingsConstants.ProfileCustomizationScrollPositions;
let closure_13 = UserProfileEditConstants.UserProfileEditAutoFocusElement;
({ jsx: closure_14, Fragment: closure_15, jsxs: closure_16 } = Fragment);
let closure_17 = [1];
let closure_18 = module_1658.createAnimatedComponent(ScrollView);
let obj = { stickyHeader: { zIndex: 2 }, tabsAnchor: obj2 };
obj2 = { marginTop: nativeDefault.space.PX_12 };
let closure_19 = createStyles.createStyles(obj);
let obj3 = { assetOrigin: ProfilePendingImageTypes.AssetOriginTypes.NEW_ASSET, imageUri: AssetRegistryDefault, staticImageUri: AssetRegistryDefault, description: "", originalAsset: "applicationId" };
let closure_24 = { code: "(function UserProfileEditFormTsx1(){let[isScrolledAboveTryItOutSection,isBoardTabOnScreen]=this.__closure;return isScrolledAboveTryItOutSection.get()&&!isBoardTabOnScreen.get();})" };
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
