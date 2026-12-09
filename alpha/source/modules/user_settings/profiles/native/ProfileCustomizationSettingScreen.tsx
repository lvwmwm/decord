// Module ID: 16595
// Function ID: 16596
// Name: ProfileCustomizationSettingScreen
// Dependencies: [109, 19, 17, 10393, 8664, 14914, 1081, 1071, 8738, 21, 5204, 575, 1113, 16596, 16639, 16497, 14956, 5716, 5264, 8825, 16502, 7324, 9234, 16503, 16508, 504, 16511, 5584, 10395, 16512, 14504, 16516, 13573, 13576, 2]

// Module 16595 (ProfileCustomizationSettingScreen)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import intl2 from "intl" /* 1113 */;
import AppAnalyticsUtilsDefault from "AppAnalyticsUtils" /* 5584 */;
import Constants2 from "Constants" /* 8738 */;
import GuildIdentityActionCreators from "GuildIdentityActionCreators" /* 10395 */;
import UserSettingsEditUserProfileDefault from "UserSettingsEditUserProfile" /* 16596 */;
import UserSettingsEditGuildProfileDefault from "UserSettingsEditGuildProfile" /* 16639 */;
import _objectWithoutProperties from "_objectWithoutProperties" /* 109 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10393 */;
import UserProfileSettingsStore from "UserProfileSettingsStore" /* 8664 */;
import WidgetStore from "WidgetStore" /* 14914 */;
import Constants from "Constants" /* 1071 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5204 */;
import size from "module_2" /* 2 */;

let closure_12;
let closure_15;
let closure_16;
let closure_17;
let map1;
let obj2;
function getReturnSection() {
  const state = ProfileCustomizationNavigationStore.getState();
  let WIDGETS;
  if (state.subsection === ProfileCustomizationSubsection.USER_PROFILE) {
    if (tmp2 === UserProfileSections.WIDGETS) {
      if (WidgetStore.hasUnsavedChanges()) {
        WIDGETS = tmp4.WIDGETS;
      }
    }
  }
  return WIDGETS;
}
let closure_3 = ["handleSubmit"];
let closure_4 = ["guild", "handleSubmit"];
const View = react_native.View;
const ProfileCustomizationSubsection = UserSettingsConstants.ProfileCustomizationSubsection;
({ AnalyticEvents: closure_12, AnalyticsSections: map1 } = Constants);
const UserProfileSections = Constants2.UserProfileSections;
({ jsx: closure_15, Fragment: closure_16, jsxs: closure_17 } = Fragment);
let obj = { container: { height: "100%" }, controls: { paddingTop: 4 }, page: { flex: 1 }, profileSelector: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.MOBILE_ACTIONSHEET_BACKGROUND };
let closure_18 = createStyles.createStyles(obj);
let obj3 = {
  renderLabel() {
    const intl = intl2.intl;
    return intl.string(intl2.t["2p07FR"]);
  },
  id: "edit-user-profile",
  renderPage(arg0) {
    let autoFocusElement;
    let initialTab;
    ({ autoFocusElement, initialTab } = arg0);
    return closure_15(UserSettingsEditUserProfileDefault, { autoFocusElement, initialTab });
  },
  subSection: ProfileCustomizationSubsection.USER_PROFILE
};
let items = [
  obj3,
  {
    renderLabel() {
      const intl = intl2.intl;
      return intl.string(intl2.t.kPHroX);
    },
    id: "edit-user-profiles-guilds",
    renderPage() {
      return closure_15(UserSettingsEditGuildProfileDefault, {});
    },
    subSection: ProfileCustomizationSubsection.GUILD
  }
];
const memoResult = react.memo(function ProfileCustomizationSettingScreen() {
  let DisableCustomTheme;
  let field;
  let guardUnsavedChanges;
  let guild;
  let handleSelectGuild;
  let handleSelectMainProfile;
  let handleSubmit;
  let handleSubmit2;
  let hasGuilds;
  let hasSwitchedProfile;
  let id;
  let items4;
  let num2;
  let obj10;
  let obj11;
  let onLayout;
  let ref;
  let state;
  let tmp29;
  let tmp37Result2;
  let tmp43;
  let tmp44;
  let tmpResult3;
  const tmp = handleSubmit;
  let tmp2 = handleSubmit2;
  handleSubmit(handleSubmit2[15])();
  const tmp4 = closure_18();
  let obj = field(handleSubmit2[16]);
  const isMobileWidgetEditingEnabled = obj.useIsMobileWidgetEditingEnabled("ProfileCustomizationSettingScreen");
  let obj2 = field(handleSubmit2[17]);
  const token = obj2.useToken(handleSubmit(handleSubmit2[11]).colors.MOBILE_ACTIONSHEET_BACKGROUND);
  const obj3 = field(handleSubmit2[18]);
  const theme = obj3.useThemeContext().theme;
  const tmp8 = handleSubmit(handleSubmit2[19])();
  const width = tmp8.width;
  let num = 0;
  ({ ref, onLayout } = tmp8);
  if (undefined !== width) {
    num = width;
  }
  ({ hasSwitchedProfile, hasGuilds, handleSelectMainProfile, handleSelectGuild } = tmp(tmp2[20])());
  tmp(tmp2[20])();
  const tmp5Result = field(tmp2[21]);
  const settingNavigationRoute = tmp5Result.useSettingNavigationRoute();
  const params = settingNavigationRoute.params;
  let autoFocusElement;
  if (params != null) {
    autoFocusElement = params.autoFocusElement;
  }
  const params2 = settingNavigationRoute.params;
  let initialTab;
  if (params2 != null) {
    initialTab = params2.initialTab;
  }
  field = ProfileCustomizationNavigationStore.useField("subsection");
  let closure_0 = { autoFocusElement, initialTab };
  const mapped = items.map((renderLabel) => {
    let renderPage;
    const obj = { label: renderLabel.renderLabel(), id, page: renderPage(closure_0) };
    ({ id, renderPage } = renderLabel);
    return obj;
  });
  const obj4 = {
    items: mapped,
    pageWidth: num,
    defaultIndex: num2,
    onPageChange(arg0) {
      let first = items[arg0];
      if (first == null) {
        first = items[0];
      }
      const obj = { subsection: first.subSection };
      state.setState(obj);
    },
    onPageChangeStart(arg0, arg1) {
      return guardUnsavedChanges(arg1);
    }
  };
  num2 = 0;
  const useSegmentedControlState = field(tmp2[22]).useSegmentedControlState;
  field(tmp2[22]);
  const tmp16 = ProfileCustomizationSubsection;
  if (field === ProfileCustomizationSubsection.GUILD) {
    num2 = 1;
  }
  const segmentedControlState = useSegmentedControlState(obj4);
  const tmp18 = tmp(tmp2[23])();
  handleSubmit = tmp18.handleSubmit;
  const tmp19 = _objectWithoutProperties(tmp18, guardUnsavedChanges);
  const tmp20 = tmp(tmp2[24])();
  ({ guild, handleSubmit: handleSubmit2 } = tmp20);
  items = [UserProfileSettingsStore, WidgetStore];
  const tmp21 = _objectWithoutProperties(tmp20, id);
  const tmp5Result4 = field(tmp2[25]);
  const stateFromStoresObject = tmp5Result4.useStateFromStoresObject(items, () => {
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
  let isSubmitting = tmp19.isSubmitting;
  const hasInvalidWidgetChanges = stateFromStoresObject.hasInvalidWidgetChanges;
  if (!isSubmitting) {
    isSubmitting = tmp21.isSubmitting;
  }
  const items1 = [field, handleSubmit, handleSubmit2];
  const callback = react.useCallback(() => {
    let tmp2;
    if (field === ProfileCustomizationSubsection.GUILD) {
      tmp2 = handleSubmit2();
    } else {
      tmp2 = handleSubmit();
    }
    return tmp2;
  }, items1);
  const obj5 = { hasUnsavedChanges, isSubmitting, shouldBlockExit: tmp19.isWaitingForHexagonCampaignEnrollment, getReturnSection, onSave: callback };
  const tmp24 = tmp(tmp2[26])(obj5);
  guardUnsavedChanges = tmp24.guardUnsavedChanges;
  const items2 = [field];
  const saveAndClose = tmp24.saveAndClose;
  const effect = react.useEffect(() => {
    const obj = AppAnalyticsUtilsDefault;
    const obj2 = { settings_type: "user", subsection: field, destination_pane: map1.SETTINGS_CUSTOMIZE_PROFILE };
    obj.trackWithMetadata(constants.SETTINGS_PANE_VIEWED, obj2);
  }, items2);
  id = undefined;
  const GUILD = tmp16.GUILD;
  const obj7 = react;
  if (guild != null) {
    id = guild.id;
  }
  const items3 = [id];
  const effect1 = obj7.useEffect(() => {
    if (null != id) {
      const obj = GuildIdentityActionCreators;
      const guildIdentitySettings = obj.initGuildIdentitySettings(tmp);
    }
  }, items3);
  const obj6 = { onSave: saveAndClose, saveButtonDisabled: tmp29, isSubmitting, showTitleAndBackButton: isMobileWidgetEditingEnabled, backgroundColor: token };
  tmp29 = !hasUnsavedChanges;
  const tmpResult = tmp(tmp2[29]);
  if (hasUnsavedChanges) {
    tmp29 = hasInvalidWidgetChanges;
  }
  tmpResult(obj6);
  let tmp33Result = null;
  if (hasGuilds) {
    const obj8 = { theme, children: closure_15(DisableCustomTheme, obj10) };
    const ThemeContextProvider = tmp5(tmp2[18]).ThemeContextProvider;
    const obj9 = { style: tmp4.profileSelector, children: closure_15(tmpResult3, obj11) };
    DisableCustomTheme = tmp5(tmp2[30]).DisableCustomTheme;
    let tmp36 = null;
    const tmp34 = View;
    tmpResult3 = tmp(tmp2[31]);
    if (field === GUILD) {
      tmp36 = guild;
    }
    obj10 = { children: closure_15(tmp34, obj9) };
    obj11 = { guild: tmp36, onBeforeOpen: guardUnsavedChanges, onSelectMainProfile: handleSelectMainProfile, onSelectGuild: handleSelectGuild };
    tmp33Result = tmp33(ThemeContextProvider, obj8);
  }
  const obj13 = { style: null, children: null };
  const obj12 = { style: tmp4.container, ref, onLayout, children: tmp37Result2 };
  if (isMobileWidgetEditingEnabled) {
    let tmp37Result;
    obj13.style = tmp4.page;
    if (field === GUILD) {
      const obj14 = { header: tmp33Result, showGuildSelector: false };
      tmp37Result = tmp37(tmp(tmp2[14]), obj14);
    } else {
      const obj15 = { header: tmp33Result, autoFocusElement: tmp43, initialTab: tmp44 };
      tmp43 = undefined;
      const tmpResult4 = tmp(tmp2[13]);
      if (!hasSwitchedProfile) {
        tmp43 = autoFocusElement;
      }
      tmp44 = undefined;
      if (!hasSwitchedProfile) {
        tmp44 = initialTab;
      }
      tmp37Result = tmp37(tmpResult4, obj15);
    }
    obj13.children = tmp37Result;
    tmp37Result2 = tmp37(tmp38, obj13);
  } else {
    const obj16 = { children: items4 };
    obj13.style = tmp4.controls;
    const obj17 = { state: segmentedControlState };
    obj13.children = closure_15(field(tmp2[32]).Tabs, obj17);
    items4 = [closure_15(View, obj13), ];
    const obj18 = { state: segmentedControlState };
    items4[1] = closure_15(field(tmp2[33]).SegmentedControlPages, obj18);
    tmp37Result2 = closure_17(closure_16, obj16);
  }
  return closure_15(View, obj12);
});
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/ProfileCustomizationSettingScreen.tsx");

export default memoResult;
