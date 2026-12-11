// Module ID: 16560
// Function ID: 16561
// Name: UserProfileEditorV2RouteContext
// Dependencies: [32, 19, 10438, 1081, 8785, 21, 6035, 15017, 7363, 16561, 2180, 2]
// Exports: UserProfileEditorV2RouteProvider

// Module 16560 (UserProfileEditorV2RouteContext)
import Fragment from "Fragment" /* 21 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import ContextUtilsDefault from "ContextUtils" /* 6035 */;
import Constants from "Constants" /* 8785 */;
import UserProfileEditorV2Route from "UserProfileEditorV2Route" /* 16561 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore_mod from "ProfileCustomizationNavigationStore" /* 10438 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault, redux;

let c9;
let tmp4;
let ProfileCustomizationNavigationStore = ProfileCustomizationNavigationStore_mod;
let closure_6 = UserSettingsConstants.ProfileCustomizationSubsection;
const UserProfileSections = Constants.UserProfileSections;
const jsx = Fragment.jsx;
[c9, tmp4] = ContextUtilsDefault();
_slicedToArray(ContextUtilsDefault(), 2);
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2RouteContext.tsx");

export const useUserProfileEditorV2Route = tmp4;
export function UserProfileEditorV2RouteProvider(children) {
  let canUseGuildStyles;
  let currentUser;
  let hasItem;
  let isGuildProfile;
  let navigate;
  ({ currentUser, defaultSection: require } = children);
  let isMobileWidgetEditingEnabled;
  let memo;
  ProfileCustomizationNavigationStore = undefined;
  let result1;
  let memo1;
  let route;
  redux = undefined;
  children = children.children;
  const tmp = ProfileCustomizationNavigationStore.useField("subsection") === result1.GUILD;
  importDefault = tmp;
  let obj = require("MobileWidgetEditingExperiment");
  isMobileWidgetEditingEnabled = obj.useIsMobileWidgetEditingEnabled("ProfileCustomizationSettingScreenV2");
  let obj2 = require("useSettingNavigationRoute");
  const params = obj2.useSettingNavigationRoute().params;
  let initialTab;
  if (params != null) {
    initialTab = params.initialTab;
  }
  const items = [tmp, isMobileWidgetEditingEnabled];
  const obj3 = memo;
  memo = memo.useMemo(() => {
    const obj = UserProfileEditorV2Route;
    const obj2 = { isGuildProfile, isWidgetEditingEnabled: isMobileWidgetEditingEnabled };
    return obj.getAvailableContentTabs(obj2);
  }, items);
  const obj5 = require("PremiumUtils");
  const result = obj5.canUsePremiumGuildMemberProfile(currentUser);
  ProfileCustomizationNavigationStore = result;
  const obj6 = require("PremiumUtils");
  result1 = obj6.canUsePremiumProfileCustomization(currentUser);
  const items1 = [tmp, result, result1];
  memo1 = memo.useMemo(() => {
    const obj = UserProfileEditorV2Route;
    const obj2 = { isGuildProfile, canUseGuildStyles, canUsePremiumProfileCustomization: result1 };
    return obj.getUserProfileEditorNavModel(obj2);
  }, items1);
  const tmp8 = initialTab(memo.useState(() => {
    let obj;
    if (null != initialTab) {
      obj = { section: "content", tab: tmp };
      const obj2 = { section: "content", tab: tmp };
    } else if ("styles" === require) {
      obj = { section: "styles" };
    } else {
      obj = { section: "content", tab: UserProfileSections.MAIN };
    }
    return obj;
  }), 2);
  route = tmp8[0];
  redux = tmp10;
  if ("styles" === route.section) {
    const sections = memo1.sections;
    hasItem = sections.includes("styles");
  } else {
    hasItem = memo.includes(route.tab);
  }
  if (!hasItem) {
    const obj4 = { section: "content", tab: memo1.MAIN };
    tmp8[1](obj4);
  }
  const items2 = [route, memo, memo1];
  const obj7 = { value: obj3.useMemo(() => ({ route, availableTabs: memo, navModel: memo1, navigate }), items2), children };
  return route(redux.Provider, obj7);
}
