// Module ID: 16537
// Function ID: 16538
// Name: ProfileCustomizationSettingScreenV2
// Dependencies: [109, 32, 19, 17, 10438, 8711, 7847, 14974, 5154, 1389, 1081, 1071, 8785, 7718, 21, 575, 1659, 5242, 7666, 7693, 504, 2180, 16538, 8717, 1113, 16547, 8880, 16549, 8881, 8885, 16550, 5302, 8789, 8720, 8716, 16552, 14801, 14814, 16557, 10490, 16559, 7352, 5753, 16560, 6993, 16562, 16563, 16568, 5621, 8804, 8878, 8872, 15731, 16570, 10440, 8801, 16571, 16572, 15734, 14565, 16576, 16579, 16599, 16622, 2]
// Exports: default

// Module 16537 (ProfileCustomizationSettingScreenV2)
import get_initialized from "get initialized" /* 504 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5621 */;
import Constants2 from "Constants" /* 7718 */;
import Constants3 from "Constants" /* 8785 */;
import maybeFetchUserProfileDefault from "maybeFetchUserProfile" /* 8801 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10440 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import react_native from "react-native" /* 17 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10438 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8711 */;
import UserProfileStore from "UserProfileStore" /* 7847 */;
import WidgetStore from "WidgetStore" /* 14974 */;
import GuildMemberStore from "GuildMemberStore" /* 5154 */;
import UserStore from "UserStore" /* 1389 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import module_1659 from "module_1659" /* 1659 */;
import createStyles_mod from "createStyles" /* 5242 */;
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
const UserProfileEditorV2RouteContext = tmp(16560);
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
  const tmp3 = guildId(7666);
  const analyticsLocations = tmp3(guildId(7693).EDIT_BANNER).analyticsLocations;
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
  const tmpResult3 = tmp(16538);
  tmp4Result = user(8717);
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
  const AnalyticsLocationProvider = tmp4(7666).AnalyticsLocationProvider;
  let banner2;
  obj4 = { user, displayProfile, pendingBanner, pendingAvatarSrc, pendingThemeColors, pendingAccentColor, bannerSafeArea: num, showEditButton: result, onPressEdit: tmpResult1Result, editButtonAccessibilityLabel: stringResult, editDisabled: disabled, isUserProfileEditingRefresh: true };
  tmpResult4 = tmp(16547);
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
  const tmp4 = guildId(8880)();
  const tmp5 = guildId(16549)();
  const obj = user(8881);
  const customStatusActivity = obj.useCustomStatusActivity();
  const tmp8 = guildId(8885)(displayProfile);
  const tmp9 = guildId(16550)(user.id, displayProfile);
  let pendingBadges = tmp9.pendingBadges;
  const pendingCatalogBadges = tmp9.pendingCatalogBadges;
  const obj2 = user(5302);
  const themeContext = obj2.useThemeContext();
  ({ primaryColor, theme, secondaryColor } = themeContext);
  const obj3 = user(8789);
  const userProfileColors = obj3.useUserProfileColors({ theme, primaryColor, secondaryColor });
  const obj4 = { backgroundColor: userProfileColors.avatarBackground };
  let num = 0;
  const containerBackground = userProfileColors.containerBackground;
  if (null == customStatusActivity) {
    num = closure_19;
  }
  const obj5 = { userId: user.id, image: pendingChanges.pendingAvatar };
  const tmp6Result = user(8720);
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
  const tmp6Result4 = user(8716);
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
  const obj9 = { style: items3, children: closure_20(tmp2(16552), { user, guildId, disabled, disableStatus: false, statusStyle: obj4, isUserProfileEditingRefresh: true }) };
  items3 = [, , , ];
  ({ avatarBackground: arr4[0], avatarPosition: arr4[1] } = tmp4);
  items3[2] = tmp5.avatarContainer;
  items3[3] = obj4;
  items4 = [closure_20(closure_8, obj9), , ];
  const obj10 = { customStatusActivity, hasCustomProfileTheme: null != primaryColor, style: tmp4.customStatusBubble, emojiOnlyStyle: tmp4.emojiOnlyCustomStatusBubble };
  items4[1] = closure_20(tmp2(14801), obj10);
  const obj11 = { user, guildId, displayName: pendingGlobalName, pronouns: str2, badges: pendingBadges, catalogBadges: tmp22, badgeContainerBackground: containerBackground, displayNameAccessibilityRole: "header", pendingDisplayNameStyles: pendingChanges.pendingDisplayNameStyles, primaryGuildOverride: userPrimaryGuild, canOpenBadgeDirectory: null == guildId, showsBadgeUnreadDot: null != guildId };
  const tmp2Result = tmp2(14814);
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
  let items10;
  let items11;
  let items12;
  let items13;
  let items14;
  let obj10;
  let obj12;
  let obj17;
  let obj18;
  let obj19;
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
  let tmp43;
  let tmp44;
  let tmp45;
  let tmp46;
  let tmp54;
  let tmp57Result;
  let tmp57Result5;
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
  let tmp3 = field(16557)();
  field(16559)(field(10490)().fetchPurchasesError);
  let tmp5 = closure_25();
  const tmp6 = field(16549)();
  let obj = currentUser(5302);
  const theme = obj.useThemeContext().theme;
  const insets = field(7352)({ includeKeyboardHeight: true }).insets;
  let obj2 = currentUser(5753);
  const token = obj2.useToken(field(575).colors.BACKGROUND_BASE_LOWEST);
  field = id2.useField("subsection");
  dependencyMap = tmp10;
  const obj3 = currentUser(16560);
  const userProfileEditorV2Route = obj3.useUserProfileEditorV2Route();
  const route = userProfileEditorV2Route.route;
  let tmp57Result6 = userProfileEditorV2Route.navModel.isVisible && !field(6993)();
  const tmp15 = id1(sharedValue1.useState(0), 2)[1];
  const tmp16 = PX_16;
  if (tmp57Result6) {
    const _Math = Math;
    bottom = Math.max(tmp14, insets.bottom);
  } else {
    bottom = insets.bottom;
  }
  const sum = tmp16 + bottom;
  ({ hasGuilds, handleSelectMainProfile, handleSelectGuild } = tmp(16562)());
  tmp(16562)();
  const tmpResult = tmp(7666);
  const tmpResult3 = tmp(7693);
  const analyticsLocations = tmpResult(tmp10 ? tmpResult3.USER_SETTINGS_GUILD_PROFILE : tmpResult3.USER_SETTINGS_USER_PROFILE).analyticsLocations;
  const tmp22 = tmp(16563)();
  handleSubmit = tmp22.handleSubmit;
  const tmp23 = handleSubmit2(tmp22, route);
  const tmp24 = tmp(16568)();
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
  const tmp7Result6 = currentUser(504);
  const stateFromStores = tmp7Result6.useStateFromStores(items3, () => UserProfileSettingsStore.getPendingChanges(id1));
  const tmp34 = tmp(8804)(currentUser.id, id1);
  const obj5 = { user: currentUser, displayProfile: tmp34, pendingThemeColors: stateFromStores.pendingThemeColors };
  const tmp35 = tmp(8878)(obj5);
  const tmp36 = tmp(8872)();
  const height = tmp36.height;
  let num = 0;
  ({ ref, onLayout, width } = tmp36);
  if (undefined !== height) {
    num = height;
  }
  const tmp37 = tmp(15731)(width);
  const tmp7Result7 = currentUser(1659);
  const animatedRef = tmp7Result7.useAnimatedRef();
  const tmp7Result8 = currentUser(1659);
  const sharedValue = tmp7Result8.useSharedValue(0);
  const tmp7Result9 = currentUser(1659);
  sharedValue1 = tmp7Result9.useSharedValue(0);
  const tmp41 = tmp(16570)(sharedValue, animatedRef);
  handleHeaderLayout = tmp41.handleHeaderLayout;
  const measureTabsY = tmp41.measureTabsY;
  const items4 = [handleHeaderLayout, sharedValue1];
  ({ headerStyle, scrollHandler, tabsAnchorRef, tabsTranslateY, handleTabsBarLayout } = tmp41);
  const callback1 = obj4.useCallback((nativeEvent) => {
    handleHeaderLayout(nativeEvent);
    const layout = nativeEvent.nativeEvent.layout;
    const result = sharedValue1.set(layout.y + layout.height);
  }, items4);
  const items5 = [closure_28, sharedValue1, sharedValue, xl];
  let c0;
  let c1;
  let c2;
  [tmp43, tmp44, tmp45, tmp46] = items5;
  const tmp7Result10 = currentUser(1659);
  class ProfileCustomizationSettingScreenV2Tsx1 {
    constructor() {
      const value = _undefined.get();
      const value2 = _undefined2.get();
      const bound = Math.min(c2, Math.max(0, value + c2 - value2));
      const obj = { top: Math.max(0, value - value2), borderTopLeftRadius: bound, borderTopRightRadius: bound };
      return obj;
    }
  }
  const items6 = [tmp44, tmp45, tmp46];
  ProfileCustomizationSettingScreenV2Tsx1.__closure = items6;
  ProfileCustomizationSettingScreenV2Tsx1.__workletHash = 7571175928607;
  ProfileCustomizationSettingScreenV2Tsx1.__initData = tmp43;
  id2 = undefined;
  const animatedStyle = tmp7Result10.useAnimatedStyle(ProfileCustomizationSettingScreenV2Tsx1);
  if (guild != null) {
    id2 = guild.id;
  }
  const items7 = [id2];
  const effect1 = obj4.useEffect(() => {
    if (null != id2) {
      const obj = GuildIdentityActionCreators;
      const guildIdentitySettings = obj.initGuildIdentitySettings(tmp);
    }
  }, items7);
  const items8 = [currentUser, id1];
  const effect2 = obj4.useEffect(() => {
    if (null != id1) {
      const obj = GuildIdentityActionCreators;
      obj.setCurrentGuild(id1);
    }
    const tmp5 = maybeFetchUserProfileDefault;
    tmp5(currentUser.id, currentUser.getAvatarURL(id1, 80), { guildId: id1 });
  }, items8);
  const items9 = [route, field === constants.GUILD];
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
  }, items9);
  const obj6 = { hasUnsavedChanges, onSave: callback, isSubmitting: tmp23.isSubmitting || tmp25.isSubmitting, shouldBlockExit: tmp23.isWaitingForHexagonCampaignEnrollment, getReturnSection: callback2 };
  ({ saveAndClose, guardUnsavedChanges } = tmp(16571)(obj6));
  const obj7 = { onSave: saveAndClose, saveButtonDisabled: tmp54, isSubmitting: tmp23.isSubmitting || tmp25.isSubmitting, showTitleAndBackButton: true, backgroundColor: token };
  tmp54 = !hasUnsavedChanges;
  tmp(16571)(obj6);
  const tmpResult4 = tmp(16572);
  if (hasUnsavedChanges) {
    tmp54 = hasInvalidWidgetChanges;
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
  const AnalyticsLocationProvider = tmp7(7666).AnalyticsLocationProvider;
  obj10 = { theme: theme2, primaryColor, secondaryColor, children: items11 };
  ThemeContextProvider = tmp7(5302).ThemeContextProvider;
  const obj11 = { style: items10, children: closure_20(tmp(15734), obj12) };
  items10 = [tmp5.previewBackground, animatedStyle];
  const View = tmp(1659).View;
  obj12 = { gradientHeight: num, bannerHeight: tmp37, style: { top: "auto", height: num } };
  items11 = [closure_20(View, obj11), , ];
  const obj14 = { style: items12 };
  items12 = [tmp6.bounceOffset, tmp5.bounceOffset];
  const obj13 = { ref: animatedRef, onScroll: scrollHandler, onContentSizeChange: measureTabsY, scrollEventThrottle: 16, contentContainerStyle: { paddingBottom: sum }, keyboardShouldPersistTaps: "handled", children: items13 };
  items13 = [closure_20(handleHeaderLayout, obj14), , , ];
  const obj15 = { style: items14, onLayout: callback1, children: tmp57Result };
  items14 = [tmp5.stickyProfileSelector, headerStyle];
  tmp57Result = null;
  const View2 = tmp(1659).View;
  const tmp60 = closure_24;
  if (hasGuilds) {
    const obj16 = { theme, children: closure_20(DisableCustomTheme, obj17) };
    const ThemeContextProvider2 = tmp7(5302).ThemeContextProvider;
    obj17 = { children: closure_20(handleHeaderLayout, obj18) };
    obj18 = { style: tmp5.profileSelector, children: closure_20(tmp(16576), obj19) };
    DisableCustomTheme = tmp7(14565).DisableCustomTheme;
    obj19 = { guild: tmp31, onBeforeOpen: guardUnsavedChanges, onSelectMainProfile: handleSelectMainProfile, onSelectGuild: handleSelectGuild };
    tmp57Result = tmp57(ThemeContextProvider2, obj16);
  }
  items13[1] = closure_20(View2, obj15);
  items13[2] = closure_20(ProfilePreviewFrame, { user: currentUser, guildId: id1, displayProfile: tmp34, pendingChanges: stateFromStores, disabled: tmp23.isSubmitting || tmp25.isSubmitting });
  if ("styles" === route.section) {
    let tmp57Result4 = !tmp10;
    if (field === constants.GUILD) {
      tmp57Result4 = null != id1;
    }
    if (tmp57Result4) {
      const obj20 = { guildId: id1, editingDisabled: isDisabled };
      tmp57Result4 = tmp57(tmp(16579), obj20, combined);
    }
    tmp57Result5 = tmp57Result4;
  } else {
    const obj21 = { tab: route.tab, editingDisabled: isDisabled, scrollPosition: sharedValue, scrollViewRef: animatedRef, tabsAnchorRef, measureTabsY, tabsTranslateY, handleTabsBarLayout };
    tmp57Result5 = tmp57(tmp(16599), obj21, combined);
  }
  items13[3] = tmp57Result5;
  items11[1] = closure_21(tmp60, obj13);
  if (tmp57Result6) {
    const obj22 = { currentUser, onHeightChange: tmp15 };
    tmp57Result6 = tmp57(tmp(16622), obj22);
  }
  items11[2] = tmp57Result6;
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
    const obj2 = { currentUser: stateFromStores, defaultSection, children: closure_20(ProfileCustomizationSettingScreenV2Body, obj3) };
    obj3 = { currentUser: stateFromStores };
    const UserProfileEditorV2RouteProvider = UserProfileEditorV2RouteContext.UserProfileEditorV2RouteProvider;
    tmp4 = closure_20(UserProfileEditorV2RouteProvider, obj2);
  }
  return tmp4;
};
