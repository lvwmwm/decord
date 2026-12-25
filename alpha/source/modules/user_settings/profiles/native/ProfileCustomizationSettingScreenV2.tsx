// Module ID: 17013
// Function ID: 17014
// Name: ProfileCustomizationSettingScreenV2
// Dependencies: [109, 32, 19, 17, 10645, 8901, 8027, 11031, 5311, 1392, 1081, 1071, 8981, 7887, 21, 575, 1662, 5398, 7834, 7861, 504, 2183, 17014, 8909, 1114, 17022, 9076, 17024, 9077, 9082, 17025, 5431, 8985, 9081, 8905, 17028, 15227, 15240, 17032, 8912, 17034, 7518, 5916, 17035, 7159, 17037, 17038, 17043, 5785, 9000, 9074, 9068, 16220, 17045, 17046, 10646, 8997, 17047, 17048, 16223, 14989, 17052, 17055, 17078, 17101, 2]
// Exports: default

// Module 17013 (ProfileCustomizationSettingScreenV2)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5785 */;
import Constants2 from "Constants" /* 7887 */;
import Constants3 from "Constants" /* 8981 */;
import maybeFetchUserProfileDefault from "maybeFetchUserProfile" /* 8997 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10646 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10645 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8901 */;
import UserProfileStore from "UserProfileStore" /* 8027 */;
import WidgetStore from "WidgetStore" /* 11031 */;
import GuildMemberStore from "GuildMemberStore" /* 5311 */;
import UserStore from "UserStore" /* 1392 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import module_1662 from "module_1662" /* 1662 */;
import createStyles_mod from "createStyles" /* 5398 */;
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
const UserProfileEditorV2RouteContext = tmp(17035);
function ProfilePreviewBanner(user) {
  let banner;
  let disabled;
  let displayProfile;
  let hideEditButton;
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
  ({ displayProfile, pendingBanner, hideEditButton } = user);
  ({ pendingAvatarSrc, pendingThemeColors, pendingAccentColor, disabled } = user);
  if (hideEditButton === undefined) {
    hideEditButton = false;
  }
  const tmp = guildId;
  const tmp3 = guildId(7834);
  const analyticsLocations = tmp3(guildId(7861).EDIT_BANNER).analyticsLocations;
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
    const tmpResult = tmp(2183);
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
  const tmpResult3 = tmp(17014);
  tmp4Result = user(8909);
  const tmpResult1Result = tmpResult3(obj2);
  const intl = tmp4(1114).intl;
  const string = intl.string;
  const t = tmp4(1114).t;
  if (null != guildId) {
    stringResult = string(t["95hPAe"]);
  } else {
    stringResult = string(t.VqsHy0);
  }
  const obj3 = { value: analyticsLocations, children: closure_20(tmpResult4, obj4) };
  const AnalyticsLocationProvider = tmp4(7834).AnalyticsLocationProvider;
  let banner2;
  obj4 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: num, showEditButton: result, onPressEdit: tmpResult1Result, editButtonAccessibilityLabel: stringResult, editDisabled: disabled, isUserProfileEditingRefresh: true };
  tmpResult4 = tmp(17022);
  if (displayProfile != null) {
    banner2 = displayProfile.banner;
  }
  num = undefined;
  if (null == banner2) {
    num = 12;
  }
  if (result) {
    result = !hideEditButton;
  }
  return closure_20(AnalyticsLocationProvider, obj3);
}
function ProfilePreviewFrame(user) {
  let disabled;
  let displayProfile;
  let hideEditButtons;
  let items1;
  let items2;
  let items3;
  let items4;
  let items5;
  let pendingChanges;
  let pendingGlobalName;
  let primaryColor;
  let secondaryColor;
  let theme;
  let tmp22;
  user = user.user;
  const guildId = user.guildId;
  ({ displayProfile, pendingChanges, disabled, hideEditButtons } = user);
  const animatedStyle = user.animatedStyle;
  if (hideEditButtons === undefined) {
    hideEditButtons = false;
  }
  const tmp = closure_24();
  let tmp2 = guildId;
  const tmp4 = guildId(9076)();
  const tmp5 = guildId(17024)();
  const obj = user(9077);
  const customStatusActivity = obj.useCustomStatusActivity();
  const tmp8 = guildId(9082)(displayProfile);
  const tmp9 = guildId(17025)(user.id, displayProfile);
  let pendingBadges = tmp9.pendingBadges;
  const pendingCatalogBadges = tmp9.pendingCatalogBadges;
  const obj2 = user(5431);
  const themeContext = obj2.useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  const obj3 = user(8985);
  const userProfileColors = obj3.useUserProfileColors({ theme, primaryColor, secondaryColor });
  const obj4 = { backgroundColor: userProfileColors.avatarBackground };
  let num = 0;
  const containerBackground = userProfileColors.containerBackground;
  if (null == customStatusActivity) {
    num = closure_19;
  }
  const obj5 = { userId: user.id, image: pendingChanges.pendingAvatar };
  const tmp6Result = user(9081);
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
  const tmp6Result4 = user(8905);
  const userPrimaryGuild = tmp6Result4.useUserPrimaryGuild(pendingChanges.pendingPrimaryGuildId);
  const obj6 = { style: items1, children: items2 };
  items1 = [tmp.previewFrame, animatedStyle];
  let str3 = guildId;
  const obj7 = { user, guildId, displayProfile, pendingAvatarSrc, pendingBanner: pendingChanges.pendingBanner, pendingThemeColors: pendingChanges.pendingThemeColors, pendingAccentColor: pendingChanges.pendingAccentColor, disabled, hideEditButton: hideEditButtons };
  const View = tmp2(1662).View;
  const id = user.id;
  const tmp19 = ProfilePreviewBanner;
  if (guildId == null) {
    str3 = "main";
  }
  items2 = [closure_20(tmp19, obj7, "" + id + "-" + str3), ];
  const obj8 = { style: items3, children: items5 };
  items3 = [, , , ];
  ({ profileContentWrapper: arr4[0], profileContent: arr4[1] } = tmp4);
  items3[2] = { paddingTop: num };
  items3[3] = tmp.previewContent;
  const obj9 = { style: items4, children: closure_20(tmp2(17028), { user, guildId, disabled, disableStatus: false, statusStyle: obj4, isUserProfileEditingRefresh: true, hideEditButton: hideEditButtons }) };
  items4 = [, , , ];
  ({ avatarBackground: arr5[0], avatarPosition: arr5[1] } = tmp4);
  items4[2] = tmp5.avatarContainer;
  items4[3] = obj4;
  items5 = [closure_20(closure_8, obj9), , ];
  const obj10 = { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble };
  items5[1] = closure_20(tmp2(15227), obj10);
  const obj11 = { user, guildId, displayName: pendingGlobalName, pronouns: str2, badges: pendingBadges, catalogBadges: tmp22, badgeContainerBackground: containerBackground, displayNameAccessibilityRole: "header", pendingDisplayNameStyles: pendingChanges.pendingDisplayNameStyles, primaryGuildOverride: userPrimaryGuild, canOpenBadgeDirectory: null == guildId, showsBadgeUnreadDot: null != guildId };
  const tmp20 = closure_8;
  const tmp2Result = tmp2(15240);
  if (null != guildId) {
    pendingBadges = tmp8;
  }
  tmp22 = undefined;
  if (null == guildId) {
    tmp22 = pendingCatalogBadges;
  }
  items5[2] = closure_20(tmp2Result, obj11);
  items2[1] = closure_21(tmp20, obj8);
  return closure_21(View, obj6);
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
  let headerTranslateY;
  let height;
  let isCosmeticSheetOpen;
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let items8;
  let items9;
  let obj10;
  let obj12;
  let obj17;
  let obj18;
  let obj19;
  let obj9;
  let onLayout;
  let previewAndContentStyle;
  let previewBackgroundStyle;
  let previewFrameStyle;
  let primaryColor;
  let profileSelectorStyle;
  let ref;
  let saveAndClose;
  let scrollHandler;
  let secondaryColor;
  let tabsAnchorRef;
  let tabsTranslateY;
  let theme2;
  let tmp50;
  let tmp53Result;
  let tmp53Result5;
  let width;
  currentUser = currentUser.currentUser;
  let field;
  dependencyMap = undefined;
  let handleSubmit;
  handleSubmit2 = undefined;
  let id1;
  let sharedValue1;
  let handleHeaderLayout;
  let id2;
  let tmp = field;
  const tmp2 = dependencyMap;
  let tmp3 = field(17032)();
  field(17034)(field(8912)().fetchPurchasesError);
  let tmp5 = closure_24();
  const tmp6 = field(17024)();
  let obj = currentUser(5431);
  const theme = obj.useThemeContext().theme;
  const insets = field(7518)({ includeKeyboardHeight: true }).insets;
  let obj2 = currentUser(5916);
  const token = obj2.useToken(field(575).colors.BACKGROUND_BASE_LOWEST);
  field = id2.useField("subsection");
  dependencyMap = tmp10;
  const obj3 = currentUser(17035);
  const userProfileEditorV2Route = obj3.useUserProfileEditorV2Route();
  const route = userProfileEditorV2Route.route;
  let tmp53Result6 = userProfileEditorV2Route.navModel.isVisible && !field(7159)();
  const tmp15 = id1(sharedValue1.useState(0), 2)[1];
  const tmp16 = PX_16;
  if (tmp53Result6) {
    const _Math = Math;
    bottom = Math.max(tmp14, insets.bottom);
  } else {
    bottom = insets.bottom;
  }
  const sum = tmp16 + bottom;
  ({ hasGuilds, handleSelectMainProfile, handleSelectGuild } = tmp(17037)());
  tmp(17037)();
  const tmpResult = tmp(7834);
  const tmpResult3 = tmp(7861);
  const analyticsLocations = tmpResult(tmp10 ? tmpResult3.USER_SETTINGS_GUILD_PROFILE : tmpResult3.USER_SETTINGS_USER_PROFILE).analyticsLocations;
  const tmp22 = tmp(17038)();
  handleSubmit = tmp22.handleSubmit;
  const tmp23 = handleSubmit2(tmp22, route);
  const tmp24 = tmp(17043)();
  ({ guild, handleSubmit: handleSubmit2 } = tmp24);
  const tmp25 = handleSubmit2(tmp24, handleSubmit);
  const items = [UserProfileSettingsStore, WidgetStore];
  const tmp7Result = currentUser(504);
  const stateFromStoresObject = tmp7Result.useStateFromStoresObject(items, () => {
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
  const callback = obj4.useCallback(() => {
    let tmp3;
    const tmp = closure_2;
    if (tmp) {
      tmp3 = handleSubmit2();
    } else {
      tmp3 = handleSubmit();
    }
    return tmp3;
  }, items1);
  const effect = obj4.useEffect(() => {
    const obj = AppAnalyticsUtilsDefault;
    const obj2 = { settings_type: "user", subsection: field, destination_pane: constants2.SETTINGS_CUSTOMIZE_PROFILE };
    obj.trackWithMetadata(constants.SETTINGS_PANE_VIEWED, obj2);
  }, items2);
  let tmp31 = null;
  const tmp27 = UserProfileSettingsStore;
  if (field === constants.GUILD) {
    tmp31 = guild;
  }
  id1 = undefined;
  if (tmp31 != null) {
    id1 = tmp31.id;
  }
  let isDisabled = tmp26;
  if (null != tmp31) {
    isDisabled = tmp25.isDisabled;
  }
  const items3 = [tmp27];
  const tmp7Result5 = currentUser(504);
  const stateFromStores = tmp7Result5.useStateFromStores(items3, () => UserProfileSettingsStore.getPendingChanges(id1));
  const tmp34 = tmp(9000)(currentUser.id, id1);
  const obj5 = { user: currentUser, displayProfile: tmp34, pendingThemeColors: stateFromStores.pendingThemeColors };
  const tmp35 = tmp(9074)(obj5);
  const tmp36 = tmp(9068)();
  ({ width, height } = tmp36);
  let num = 0;
  ({ ref, onLayout } = tmp36);
  if (undefined !== height) {
    num = height;
  }
  const tmp37 = tmp(16220)(width);
  const tmp7Result6 = currentUser(1662);
  const animatedRef = tmp7Result6.useAnimatedRef();
  const tmp7Result7 = currentUser(1662);
  const sharedValue = tmp7Result7.useSharedValue(0);
  const tmp7Result8 = currentUser(1662);
  sharedValue1 = tmp7Result8.useSharedValue(0);
  const tmp41 = tmp(17045)(sharedValue, animatedRef);
  handleHeaderLayout = tmp41.handleHeaderLayout;
  const measureTabsY = tmp41.measureTabsY;
  const items4 = [handleHeaderLayout, sharedValue1];
  ({ headerStyle, headerTranslateY, scrollHandler, tabsAnchorRef, tabsTranslateY, handleTabsBarLayout } = tmp41);
  const callback1 = obj4.useCallback((nativeEvent) => {
    handleHeaderLayout(nativeEvent);
    const layout = nativeEvent.nativeEvent.layout;
    const result = sharedValue1.set(layout.y + layout.height);
  }, items4);
  id2 = undefined;
  ({ isCosmeticSheetOpen, previewAndContentStyle, previewFrameStyle, previewBackgroundStyle, profileSelectorStyle } = tmp(17046)({ containerWidth: width, headerTranslateY, previewTop: sharedValue1, scrollPosition: sharedValue }));
  tmp(17046)({ containerWidth: width, headerTranslateY, previewTop: sharedValue1, scrollPosition: sharedValue });
  if (guild != null) {
    id2 = guild.id;
  }
  const items5 = [id2];
  const effect1 = obj4.useEffect(() => {
    if (null != id2) {
      const obj = GuildIdentityActionCreators;
      const guildIdentitySettings = obj.initGuildIdentitySettings(tmp);
    }
  }, items5);
  const items6 = [currentUser, id1];
  const effect2 = obj4.useEffect(() => {
    if (null != id1) {
      const obj = GuildIdentityActionCreators;
      obj.setCurrentGuild(id1);
    }
    const tmp5 = maybeFetchUserProfileDefault;
    tmp5(currentUser.id, currentUser.getAvatarURL(id1, 80), { guildId: id1 });
  }, items6);
  const items7 = [route, field === constants.GUILD];
  const callback2 = obj4.useCallback(() => {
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
  }, items7);
  const obj6 = { hasUnsavedChanges, onSave: callback, isSubmitting: tmp23.isSubmitting || tmp25.isSubmitting, shouldBlockExit: tmp23.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 };
  ({ saveAndClose, guardUnsavedChanges } = tmp(17047)(obj6));
  const obj7 = { onSave: saveAndClose, saveButtonDisabled: tmp50, isSubmitting: tmp23.isSubmitting || tmp25.isSubmitting, showTitleAndBackButton: true, backgroundColor: token };
  tmp50 = !hasUnsavedChanges;
  tmp(17047)(obj6);
  const tmpResult4 = tmp(17048);
  if (hasUnsavedChanges) {
    tmp50 = hasInvalidWidgetChanges;
  }
  tmpResult4(obj7);
  let str = id1;
  ({ theme: theme2, primaryColor, secondaryColor } = tmp35);
  const id = currentUser.id;
  if (id1 == null) {
    str = "main";
  }
  const combined = "" + id + "-" + str;
  const obj8 = { value: analyticsLocations, children: closure_20(handleHeaderLayout, obj9) };
  obj9 = { ref, style: tmp5.container, onLayout, children: closure_21(ThemeContextProvider, obj10) };
  const AnalyticsLocationProvider = tmp7(7834).AnalyticsLocationProvider;
  obj10 = { theme: theme2, primaryColor, secondaryColor, children: items9 };
  ThemeContextProvider = tmp7(5431).ThemeContextProvider;
  const obj11 = { style: items8, children: closure_20(tmp(16223), obj12) };
  items8 = [tmp5.previewBackground, previewBackgroundStyle];
  const View = tmp(1662).View;
  obj12 = { gradientHeight: num, bannerHeight: tmp37, style: { top: "auto", height: num } };
  items9 = [closure_20(View, obj11), , ];
  const obj14 = { style: items10 };
  items10 = [tmp6.bounceOffset, tmp5.bounceOffset];
  const obj13 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: measureTabsY, scrollEventThrottle: 16, contentContainerStyle: { paddingBottom: sum }, keyboardShouldPersistTaps: "handled", children: items11 };
  items11 = [closure_20(handleHeaderLayout, obj14), , ];
  const obj15 = { style: items12, onLayout: callback1, children: tmp53Result };
  items12 = [tmp5.stickyProfileSelector, headerStyle, profileSelectorStyle];
  tmp53Result = null;
  const View2 = tmp(1662).View;
  const tmp56 = closure_23;
  if (hasGuilds) {
    const obj16 = { theme, children: closure_20(DisableCustomTheme, obj17) };
    const ThemeContextProvider2 = tmp7(5431).ThemeContextProvider;
    obj17 = { children: closure_20(handleHeaderLayout, obj18) };
    obj18 = { style: tmp5.profileSelector, children: closure_20(tmp(17052), obj19) };
    DisableCustomTheme = tmp7(14989).DisableCustomTheme;
    obj19 = { guild: tmp31, onBeforeOpen: guardUnsavedChanges, onSelectMainProfile: handleSelectMainProfile, onSelectGuild: handleSelectGuild };
    tmp53Result = tmp53(ThemeContextProvider2, obj16);
  }
  items11[1] = closure_20(View2, obj15);
  const obj20 = { style: items13, children: items14 };
  items13 = [tmp5.previewAndContent, previewAndContentStyle];
  const View3 = tmp(1662).View;
  items14 = [closure_20(ProfilePreviewFrame, { user: currentUser, guildId: id1, displayProfile: tmp34, pendingChanges: stateFromStores, animatedStyle: previewFrameStyle, disabled: tmp23.isSubmitting || tmp25.isSubmitting, hideEditButtons: isCosmeticSheetOpen }), ];
  if ("styles" === route.section) {
    let tmp53Result4 = !tmp10;
    if (field === constants.GUILD) {
      tmp53Result4 = null != id1;
    }
    if (tmp53Result4) {
      const obj21 = { guildId: id1, editingDisabled: isDisabled };
      tmp53Result4 = tmp53(tmp(17055), obj21, combined);
    }
    tmp53Result5 = tmp53Result4;
  } else {
    const obj22 = { tab: route.tab, editingDisabled: isDisabled, scrollPosition: sharedValue, scrollViewRef: animatedRef, tabsAnchorRef, measureTabsY, tabsTranslateY, handleTabsBarLayout };
    tmp53Result5 = tmp53(tmp(17078), obj22, combined);
  }
  items14[1] = tmp53Result5;
  items11[2] = closure_21(View3, obj20);
  items9[1] = closure_21(tmp56, obj13);
  if (tmp53Result6) {
    const obj23 = { currentUser, onHeightChange: tmp15 };
    tmp53Result6 = tmp53(tmp(17101), obj23);
  }
  items9[2] = tmp53Result6;
  return closure_20(AnalyticsLocationProvider, obj8);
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
let closure_23 = module_1662.createAnimatedComponent(ScrollView);
let createStyles = createStyles_mod;
let obj = { container: obj2, bounceOffset: obj3, previewBackground: { position: "absolute", bottom: 0, left: 0, right: 0, overflow: "hidden" }, stickyProfileSelector: { zIndex: 2 }, profileSelector: obj4, previewAndContent: { transformOrigin: "top" }, previewFrame: { overflow: "hidden", borderTopLeftRadius: xl, borderTopRightRadius: xl }, previewContent: obj5 };
obj2 = { flex: 1, backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj4 = { backgroundColor: nativeDefault.colors.BACKGROUND_BASE_LOWEST };
obj5 = { paddingBottom: nativeDefault.space.PX_16 };
let closure_24 = createStyles(obj);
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
    const obj2 = { currentUser: stateFromStores, defaultSection, children: closure_20(ProfileCustomizationSettingScreenV2Body, obj3) };
    obj3 = { currentUser: stateFromStores };
    const UserProfileEditorV2RouteProvider = UserProfileEditorV2RouteContext.UserProfileEditorV2RouteProvider;
    tmp4 = closure_20(UserProfileEditorV2RouteProvider, obj2);
  }
  return tmp4;
};
