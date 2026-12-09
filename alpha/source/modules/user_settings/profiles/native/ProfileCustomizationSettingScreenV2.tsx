// Module ID: 16477
// Function ID: 16478
// Name: ProfileCustomizationSettingScreenV2
// Dependencies: [109, 32, 19, 17, 10393, 8664, 7808, 14914, 5116, 1389, 1081, 1071, 8738, 7679, 21, 575, 1659, 5204, 7627, 7654, 504, 2180, 16478, 8670, 1113, 16487, 8833, 16489, 8834, 8838, 16490, 5264, 8742, 8673, 8669, 16492, 14740, 14753, 16497, 10445, 16499, 7313, 5716, 6954, 16500, 16502, 16503, 16508, 5584, 8757, 8831, 8825, 15670, 16510, 10395, 8754, 16511, 16512, 15673, 14504, 16516, 16519, 16531, 16554, 2]
// Exports: default

// Module 16477 (ProfileCustomizationSettingScreenV2)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5584 */;
import Constants2 from "Constants" /* 7679 */;
import Constants3 from "Constants" /* 8738 */;
import maybeFetchUserProfileDefault from "maybeFetchUserProfile" /* 8754 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10395 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10393 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;
import UserProfileStore from "UserProfileStore" /* 7808 */;
import WidgetStore from "WidgetStore" /* 14914 */;
import GuildMemberStore from "GuildMemberStore" /* 5116 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import module_1659 from "module_1659" /* 1659 */;
import createStyles_mod from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let ScrollView;
let closure_16;
let closure_17;
let closure_20;
let closure_21;
let metroImportAll;
let obj2;
let obj3;
let obj4;
let obj5;
let tmp;
const UserProfileEditorV2RouteContext = tmp(16500);
function ProfilePreviewBanner(user) {
  let banner;
  let disabled;
  let displayProfile;
  let num;
  let obj4;
  let pendingAccentColor;
  let pendingAvatarSrc;
  let pendingBanner;
  let pendingThemeColors;
  let stringResult;
  let tmp4Result;
  let tmpResult4;
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingBanner } = user);
  const tmp = guildId;
  ({ pendingAvatarSrc, pendingThemeColors, pendingAccentColor, disabled } = user);
  const tmp3 = guildId(7627);
  const analyticsLocations = tmp3(guildId(7654).EDIT_BANNER).analyticsLocations;
  const items = [UserProfileStore];
  const obj = user(504);
  const stateFromStores = obj.useStateFromStores(items, () => {
    let guildMemberProfile = null;
    if (null != guildId) {
      guildMemberProfile = UserProfileStore.getGuildMemberProfile(user.id, tmp);
    }
    return guildMemberProfile;
  });
  let result = !tmp6;
  if (null != guildId) {
    const tmpResult = tmp(2180);
    result = tmpResult.canUsePremiumGuildMemberProfile(user);
  }
  if (null != guildId) {
    let banner1;
    if (stateFromStores != null) {
      banner1 = stateFromStores.banner;
    }
    banner = banner1;
  } else if (displayProfile != null) {
    banner = displayProfile.banner;
  }
  const obj2 = { user, guildId, analyticsLocations, showRemoveBanner: tmp4Result.showRemoveBanner(pendingBanner, banner) };
  const tmpResult3 = tmp(16478);
  tmp4Result = user(8670);
  const tmpResult1Result = tmpResult3(obj2);
  const intl = tmp4(1113).intl;
  const string = intl.string;
  const t = tmp4(1113).t;
  if (null != guildId) {
    stringResult = string(t["95hPAe"]);
  } else {
    stringResult = string(t.VqsHy0);
  }
  const obj3 = { value: analyticsLocations, children: closure_20(tmpResult4, obj4) };
  const AnalyticsLocationProvider = tmp4(7627).AnalyticsLocationProvider;
  let banner2;
  obj4 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: num, showEditButton: result, onPressEdit: tmpResult1Result, editButtonAccessibilityLabel: stringResult, editDisabled: disabled, isUserProfileEditingRefresh: true };
  tmpResult4 = tmp(16487);
  if (displayProfile != null) {
    banner2 = displayProfile.banner;
  }
  num = undefined;
  if (null == banner2) {
    num = 12;
  }
  return closure_20(AnalyticsLocationProvider, obj3);
}
function ProfilePreviewFrame(user) {
  let disabled;
  let displayProfile;
  let items1;
  let items2;
  let items3;
  let items4;
  let pendingChanges;
  let pendingGlobalName;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp22;
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingChanges, disabled } = user);
  const tmp = closure_25();
  let tmp2 = guildId;
  const tmp4 = guildId(8833)();
  const tmp5 = guildId(16489)();
  const obj = user(8834);
  const customStatusActivity = obj.useCustomStatusActivity();
  const tmp8 = guildId(8838)(displayProfile);
  const tmp9 = guildId(16490)(user.id, displayProfile);
  let pendingBadges = tmp9.pendingBadges;
  const pendingCatalogBadges = tmp9.pendingCatalogBadges;
  const obj2 = user(5264);
  const themeContext = obj2.useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  const obj3 = user(8742);
  const userProfileColors = obj3.useUserProfileColors({ theme, primaryColor, secondaryColor });
  const obj4 = { backgroundColor: userProfileColors.avatarBackground };
  let num = 0;
  const containerBackground = userProfileColors.containerBackground;
  if (null == customStatusActivity) {
    num = closure_19;
  }
  const obj5 = { userId: user.id, image: pendingChanges.pendingAvatar };
  const tmp6Result = user(8673);
  const pendingAvatarSrc = tmp6Result.getPendingAvatarSrc(obj5);
  user(504);
  [][0] = GuildMemberStore;
  const items = [guildId, user.id];
  if (null != guildId) {
    let str = pendingChanges.pendingNickname;
    if (str == null) {
      str = tmp15;
    }
    if (str == null) {
      str = "";
    }
    pendingGlobalName = str;
  } else {
    pendingGlobalName = pendingChanges.pendingGlobalName;
  }
  let str2;
  if (displayProfile != null) {
    str2 = displayProfile.getPreviewPronouns(pendingChanges.pendingPronouns);
  }
  if (str2 == null) {
    str2 = "";
  }
  let str3 = guildId;
  const obj6 = { style: tmp.previewFrame, children: items1 };
  const obj7 = { user, guildId, displayProfile, pendingAvatarSrc, pendingBanner: pendingChanges.pendingBanner, pendingThemeColors: pendingChanges.pendingThemeColors, pendingAccentColor: pendingChanges.pendingAccentColor, disabled };
  const tmp6Result4 = user(8669);
  const userPrimaryGuild = tmp6Result4.useUserPrimaryGuild(pendingChanges.pendingPrimaryGuildId);
  const id = user.id;
  const tmp20 = ProfilePreviewBanner;
  if (guildId == null) {
    str3 = "main";
  }
  items1 = [closure_20(tmp20, obj7, "" + id + "-" + str3), ];
  const obj8 = { style: items2, children: items4 };
  items2 = [, , , ];
  ({ profileContentWrapper: arr3[0], profileContent: arr3[1] } = tmp4);
  items2[2] = { paddingTop: num };
  items2[3] = tmp.previewContent;
  const obj9 = { style: items3, children: closure_20(tmp2(16492), { user, guildId, disabled, disableStatus: false, statusStyle: obj4, isUserProfileEditingRefresh: true }) };
  items3 = [, , , ];
  ({ avatarBackground: arr4[0], avatarPosition: arr4[1] } = tmp4);
  items3[2] = tmp5.avatarContainer;
  items3[3] = obj4;
  items4 = [closure_20(closure_8, obj9), , ];
  const obj10 = { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble };
  items4[1] = closure_20(tmp2(14740), obj10);
  const obj11 = { user, guildId, displayName: pendingGlobalName, pronouns: str2, badges: pendingBadges, catalogBadges: tmp22, badgeContainerBackground: containerBackground, displayNameAccessibilityRole: "header", pendingDisplayNameStyles: pendingChanges.pendingDisplayNameStyles, primaryGuildOverride: userPrimaryGuild, canOpenBadgeDirectory: null == guildId, showsBadgeUnreadDot: null != guildId };
  const tmp2Result = tmp2(14753);
  if (null != guildId) {
    pendingBadges = tmp8;
  }
  tmp22 = undefined;
  if (null == guildId) {
    tmp22 = pendingCatalogBadges;
  }
  items4[2] = closure_20(tmp2Result, obj11);
  items1[1] = closure_21(closure_8, obj8);
  return closure_21(closure_8, obj6);
}
function ProfileCustomizationSettingScreenV2Body(currentUser) {
  let DisableCustomTheme;
  let ThemeContextProvider;
  let bottom;
  let closure_2;
  let guardUnsavedChanges;
  let guild;
  let handleSelectGuild;
  let handleSelectMainProfile;
  let handleSubmit2;
  let handleTabsBarLayout;
  let hasGuilds;
  let headerStyle;
  let isDisabled;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let obj11;
  let obj16;
  let obj17;
  let obj18;
  let obj8;
  let obj9;
  let onLayout;
  let primaryColor;
  let ref;
  let saveAndClose;
  let scrollHandler;
  let secondaryColor;
  let tabsAnchorRef;
  let tabsTranslateY;
  let theme2;
  let tmp10;
  let tmp40;
  let tmp41;
  let tmp42;
  let tmp43;
  let tmp51;
  let tmp54Result;
  let tmp54Result3;
  let width;
  currentUser = currentUser.currentUser;
  let field;
  dependencyMap = undefined;
  let route;
  let handleSubmit;
  handleSubmit2 = undefined;
  let id1;
  let sharedValue1;
  let handleHeaderLayout;
  let id2;
  let tmp = field;
  const tmp2 = dependencyMap;
  let tmp3 = field(16497)();
  field(16499)(field(10445)().fetchPurchasesError);
  let tmp5 = closure_25();
  const tmp6 = field(16489)();
  let obj = currentUser(5264);
  const theme = obj.useThemeContext().theme;
  const insets = field(7313)({ includeKeyboardHeight: true }).insets;
  let obj2 = currentUser(5716);
  const token = obj2.useToken(field(575).colors.BACKGROUND_BASE_LOWEST);
  [bottom, tmp10] = id1(sharedValue1.useState(0), 2);
  id1(sharedValue1.useState(0), 2);
  const tmp11 = field(6954)();
  let tmp54Result4 = !tmp11;
  if (tmp11) {
    bottom = insets.bottom;
  }
  const sum = bottom + PX_16;
  field = id2.useField("subsection");
  dependencyMap = tmp15;
  const tmp7Result = currentUser(16500);
  route = tmp7Result.useUserProfileEditorV2Route().route;
  ({ hasGuilds, handleSelectMainProfile, handleSelectGuild } = tmp(16502)());
  tmp(16502)();
  const tmpResult = tmp(7627);
  const tmpResult4 = tmp(7654);
  const analyticsLocations = tmpResult(tmp15 ? tmpResult4.USER_SETTINGS_GUILD_PROFILE : tmpResult4.USER_SETTINGS_USER_PROFILE).analyticsLocations;
  const tmp19 = tmp(16503)();
  handleSubmit = tmp19.handleSubmit;
  const tmp20 = handleSubmit2(tmp19, route);
  const tmp21 = tmp(16508)();
  ({ guild, handleSubmit: handleSubmit2 } = tmp21);
  const tmp22 = handleSubmit2(tmp21, handleSubmit);
  const items = [UserProfileSettingsStore, WidgetStore];
  const tmp7Result7 = currentUser(504);
  const stateFromStoresObject = tmp7Result7.useStateFromStoresObject(items, () => {
    let hasUnsavedChangesResult = WidgetStore.hasUnsavedChanges();
    let showNoticeResult = hasUnsavedChangesResult;
    const obj = WidgetStore;
    if (!showNoticeResult) {
      showNoticeResult = UserProfileSettingsStore.showNotice();
    }
    const obj2 = { hasUnsavedChanges: showNoticeResult, hasInvalidWidgetChanges: hasUnsavedChangesResult };
    if (hasUnsavedChangesResult) {
      hasUnsavedChangesResult = !obj.canSaveChanges();
    }
    return obj2;
  });
  const hasUnsavedChanges = stateFromStoresObject.hasUnsavedChanges;
  const items1 = [field === constants.GUILD, handleSubmit, handleSubmit2];
  const hasInvalidWidgetChanges = stateFromStoresObject.hasInvalidWidgetChanges;
  const items2 = [field];
  const callback = obj3.useCallback(() => {
    let tmp3;
    const tmp = closure_2;
    if (tmp) {
      tmp3 = handleSubmit2();
    } else {
      tmp3 = handleSubmit();
    }
    return tmp3;
  }, items1);
  const effect = obj3.useEffect(() => {
    const obj = AppAnalyticsUtilsDefault;
    const obj2 = { settings_type: "user", subsection: field, destination_pane: constants2.SETTINGS_CUSTOMIZE_PROFILE };
    obj.trackWithMetadata(constants.SETTINGS_PANE_VIEWED, obj2);
  }, items2);
  let tmp28 = null;
  const tmp24 = UserProfileSettingsStore;
  if (field === constants.GUILD) {
    tmp28 = guild;
  }
  id1 = undefined;
  if (tmp28 != null) {
    id1 = tmp28.id;
  }
  const items3 = [tmp24];
  const tmp7Result8 = currentUser(504);
  const stateFromStores = tmp7Result8.useStateFromStores(items3, () => UserProfileSettingsStore.getPendingChanges(id1));
  const tmp31 = tmp(8757)(currentUser.id, id1);
  const obj4 = { user: currentUser, displayProfile: tmp31, pendingThemeColors: stateFromStores.pendingThemeColors };
  const tmp32 = tmp(8831)(obj4);
  const tmp33 = tmp(8825)();
  const height = tmp33.height;
  let num = 0;
  ({ ref, onLayout, width } = tmp33);
  if (undefined !== height) {
    num = height;
  }
  const tmp34 = tmp(15670)(width);
  const tmp7Result9 = currentUser(1659);
  const animatedRef = tmp7Result9.useAnimatedRef();
  const tmp7Result10 = currentUser(1659);
  const sharedValue = tmp7Result10.useSharedValue(0);
  const tmp7Result11 = currentUser(1659);
  sharedValue1 = tmp7Result11.useSharedValue(0);
  const tmp38 = tmp(16510)(sharedValue, animatedRef);
  handleHeaderLayout = tmp38.handleHeaderLayout;
  const measureTabsY = tmp38.measureTabsY;
  const items4 = [handleHeaderLayout, sharedValue1];
  ({ headerStyle, scrollHandler, tabsAnchorRef, tabsTranslateY, handleTabsBarLayout } = tmp38);
  const callback1 = obj3.useCallback((nativeEvent) => {
    handleHeaderLayout(nativeEvent);
    const layout = nativeEvent.nativeEvent.layout;
    const result = sharedValue1.set(layout.y + layout.height);
  }, items4);
  const items5 = [closure_28, sharedValue1, sharedValue, xl];
  let c0;
  let c1;
  let c2;
  [tmp40, tmp41, tmp42, tmp43] = items5;
  const tmp7Result12 = currentUser(1659);
  class ProfileCustomizationSettingScreenV2Tsx1 {
    constructor() {
      const value = _undefined.get();
      const value2 = _undefined2.get();
      const bound = Math.min(c2, Math.max(0, value + c2 - value2));
      const obj = { top: Math.max(0, value - value2), borderTopLeftRadius: bound, borderTopRightRadius: bound };
      return obj;
    }
  }
  const items6 = [tmp41, tmp42, tmp43];
  ProfileCustomizationSettingScreenV2Tsx1.__closure = items6;
  ProfileCustomizationSettingScreenV2Tsx1.__workletHash = 7571175928607;
  ProfileCustomizationSettingScreenV2Tsx1.__initData = tmp40;
  id2 = undefined;
  const animatedStyle = tmp7Result12.useAnimatedStyle(ProfileCustomizationSettingScreenV2Tsx1);
  if (guild != null) {
    id2 = guild.id;
  }
  const items7 = [id2];
  const effect1 = obj3.useEffect(() => {
    if (null != id2) {
      const obj = GuildIdentityActionCreators;
      const guildIdentitySettings = obj.initGuildIdentitySettings(tmp);
    }
  }, items7);
  const items8 = [currentUser, id1];
  const effect2 = obj3.useEffect(() => {
    if (null != id1) {
      const obj = GuildIdentityActionCreators;
      obj.setCurrentGuild(id1);
    }
    const tmp5 = maybeFetchUserProfileDefault;
    tmp5(currentUser.id, currentUser.getAvatarURL(id1, 80), { guildId: id1 });
  }, items8);
  const items9 = [route, field === constants.GUILD];
  const callback2 = obj3.useCallback(() => {
    const tmp = closure_2;
    if (!tmp) {
      if ("content" === route.section) {
        if (route.tab === UserProfileSections.WIDGETS) {
          if (WidgetStore.hasUnsavedChanges()) {
            return tmp2.WIDGETS;
          }
        }
      }
    }
  }, items9);
  const obj5 = { hasUnsavedChanges, onSave: callback, isSubmitting: tmp20.isSubmitting || tmp22.isSubmitting, shouldBlockExit: tmp20.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 };
  ({ saveAndClose, guardUnsavedChanges } = tmp(16511)(obj5));
  const obj6 = { onSave: saveAndClose, saveButtonDisabled: tmp51, isSubmitting: tmp20.isSubmitting || tmp22.isSubmitting, showTitleAndBackButton: true, backgroundColor: token };
  tmp51 = !hasUnsavedChanges;
  tmp(16511)(obj5);
  const tmpResult5 = tmp(16512);
  if (hasUnsavedChanges) {
    tmp51 = hasInvalidWidgetChanges;
  }
  tmpResult5(obj6);
  let str = id1;
  ({ theme: theme2, primaryColor, secondaryColor } = tmp32);
  const id = currentUser.id;
  if (id1 == null) {
    str = "main";
  }
  const combined = "" + id + "-" + str;
  const obj7 = { value: analyticsLocations, children: closure_20(handleHeaderLayout, obj8) };
  obj8 = { ref, style: tmp5.container, onLayout, children: closure_21(ThemeContextProvider, obj9) };
  const AnalyticsLocationProvider = tmp7(7627).AnalyticsLocationProvider;
  obj9 = { theme: theme2, primaryColor, secondaryColor, children: items11 };
  ThemeContextProvider = tmp7(5264).ThemeContextProvider;
  const obj10 = { style: items10, children: closure_20(tmp(15673), obj11) };
  items10 = [tmp5.previewBackground, animatedStyle];
  const View = tmp(1659).View;
  obj11 = { gradientHeight: num, bannerHeight: tmp34, style: { top: "auto", height: num } };
  items11 = [closure_20(View, obj10), , ];
  const obj13 = { style: items12 };
  items12 = [tmp6.bounceOffset, tmp5.bounceOffset];
  const obj12 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: measureTabsY, scrollEventThrottle: 16, contentContainerStyle: { paddingBottom: sum }, keyboardShouldPersistTaps: "handled", children: items13 };
  items13 = [closure_20(handleHeaderLayout, obj13), , , ];
  const obj14 = { style: items14, onLayout: callback1, children: tmp54Result };
  items14 = [tmp5.stickyProfileSelector, headerStyle];
  tmp54Result = null;
  const View2 = tmp(1659).View;
  const tmp57 = closure_24;
  if (hasGuilds) {
    const obj15 = { theme, children: closure_20(DisableCustomTheme, obj16) };
    const ThemeContextProvider2 = tmp7(5264).ThemeContextProvider;
    obj16 = { children: closure_20(handleHeaderLayout, obj17) };
    obj17 = { style: tmp5.profileSelector, children: closure_20(tmp(16516), obj18) };
    DisableCustomTheme = tmp7(14504).DisableCustomTheme;
    obj18 = { guild: tmp28, onBeforeOpen: guardUnsavedChanges, onSelectMainProfile: handleSelectMainProfile, onSelectGuild: handleSelectGuild };
    tmp54Result = tmp54(ThemeContextProvider2, obj15);
  }
  items13[1] = closure_20(View2, obj14);
  items13[2] = closure_20(ProfilePreviewFrame, { user: currentUser, guildId: id1, displayProfile: tmp31, pendingChanges: stateFromStores, disabled: tmp20.isSubmitting || tmp22.isSubmitting });
  if ("styles" === route.section) {
    const obj19 = { editingDisabled: tmp20.isSubmitting || tmp22.isSubmitting };
    tmp54Result3 = tmp54(tmp(16519), obj19, combined);
  } else {
    const obj20 = { tab: route.tab, editingDisabled: isDisabled, scrollPosition: sharedValue, scrollViewRef: animatedRef, tabsAnchorRef, measureTabsY, tabsTranslateY, handleTabsBarLayout };
    isDisabled = tmp23;
    const tmpResult6 = tmp(16531);
    if (null != tmp28) {
      isDisabled = tmp22.isDisabled;
    }
    tmp54Result3 = tmp54(tmpResult6, obj20, combined);
  }
  items13[3] = tmp54Result3;
  items11[1] = closure_21(tmp57, obj12);
  if (!tmp11) {
    const obj21 = { currentUser, isGuildProfile: field === constants.GUILD, onHeightChange: tmp10 };
    tmp54Result4 = tmp54(tmp(16554), obj21);
  }
  items11[2] = tmp54Result4;
  return closure_20(AnalyticsLocationProvider, obj7);
}
let closure_3 = ["handleSubmit"];
let closure_4 = ["guild", "handleSubmit"];
({ View: metroImportAll, ScrollView } = react_native);
const constants = UserSettingsConstants.ProfileCustomizationSubsection;
({ AnalyticEvents: closure_16, AnalyticsSections: closure_17 } = Constants);
const UserProfileSections = Constants3.UserProfileSections;
let closure_19 = Constants2.PROFILE_CONTENT_WITHOUT_STATUS_TOP_PADDING;
({ jsx: closure_20, jsxs: closure_21 } = Fragment);
const xl = nativeDefault.radii.xl;
const PX_16 = nativeDefault.space.PX_16;
let closure_24 = module_1659.createAnimatedComponent(ScrollView);
let createStyles = createStyles_mod;
let obj = { container: obj2, bounceOffset: obj3, previewBackground: { position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden" }, stickyProfileSelector: { zIndex: 2 }, profileSelector: obj4, previewFrame: { overflow: "hidden", borderTopLeftRadius: xl, borderTopRightRadius: xl }, previewContent: obj5 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj5 = { paddingBottom: nativeDefault.space.PX_16 };
let closure_25 = createStyles(obj);
let closure_28 = { code: "(function ProfileCustomizationSettingScreenV2Tsx1(){let[previewTop,scrollPosition,PREVIEW_CORNER_RADIUS]=this.__closure;const top=previewTop.get();const scrollY=scrollPosition.get();const radius=Math.min(PREVIEW_CORNER_RADIUS,Math.max(0,top+PREVIEW_CORNER_RADIUS-scrollY));return{top:Math.max(0,top-scrollY),borderTopLeftRadius:radius,borderTopRightRadius:radius};})" };
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreenV2.tsx");

export default function ProfileCustomizationSettingScreenV2(defaultSection) {
  let currentUser;
  let obj3;
  defaultSection = defaultSection.defaultSection;
  const items = [UserStore];
  const obj = get_initialized;
  const stateFromStores = obj.useStateFromStores(items, () => currentUser.getCurrentUser());
  let tmp4 = null;
  if (null != stateFromStores) {
    const obj2 = { defaultSection, children: closure_20(ProfileCustomizationSettingScreenV2Body, obj3) };
    obj3 = { currentUser: stateFromStores };
    const UserProfileEditorV2RouteProvider = UserProfileEditorV2RouteContext.UserProfileEditorV2RouteProvider;
    tmp4 = closure_20(UserProfileEditorV2RouteProvider, obj2);
  }
  return tmp4;
};
