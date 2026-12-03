// Module ID: 16267
// Function ID: 16268
// Name: UserProfileEditorV2RouteContext
// Dependencies: [32, 19, 10216, 1081, 8677, 21, 5943, 15568, 7266, 16268, 2]
// Exports: UserProfileEditorV2RouteProvider

// Module 16267 (UserProfileEditorV2RouteContext)
import Fragment from "Fragment" /* 21 */;
import UserSettingsConstants from "UserSettingsConstants" /* 1081 */;
import ContextUtilsDefault from "ContextUtils" /* 5943 */;
import Constants from "Constants" /* 8677 */;
import UserProfileEditorV2Route from "UserProfileEditorV2Route" /* 16268 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10216 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let metroImportAll;
let tmp4;
let closure_5 = UserSettingsConstants.ProfileCustomizationSubsection;
let UserProfileSections = Constants.UserProfileSections;
const jsx = Fragment.jsx;
[metroImportAll, tmp4] = ContextUtilsDefault();
_slicedToArray(ContextUtilsDefault(), 2);
const result = size.fileFinishedImporting("modules/user_settings/profiles/native/profile_editor_v2/UserProfileEditorV2RouteContext.tsx");

export const useUserProfileEditorV2Route = tmp4;
export function UserProfileEditorV2RouteProvider(defaultSection) {
  let isGuildProfile;
  let navigate;
  defaultSection = defaultSection.defaultSection;
  let memo;
  let route;
  UserProfileSections = undefined;
  const children = defaultSection.children;
  const tmp = memo.useField("subsection") === route.GUILD;
  dependencyMap = tmp;
  let obj = defaultSection(15568);
  const isMobileWidgetEditingEnabled = obj.useIsMobileWidgetEditingEnabled("ProfileCustomizationSettingScreenV2");
  let obj2 = defaultSection(7266);
  const params = obj2.useSettingNavigationRoute().params;
  let initialTab;
  if (params != null) {
    initialTab = params.initialTab;
  }
  const items = [tmp, isMobileWidgetEditingEnabled];
  memo = initialTab.useMemo(() => {
    const obj = UserProfileEditorV2Route;
    const obj2 = { isGuildProfile, isWidgetEditingEnabled: isMobileWidgetEditingEnabled };
    return obj.getAvailableContentTabs(obj2);
  }, items);
  const tmp4 = isMobileWidgetEditingEnabled(initialTab.useState(() => {
    let obj;
    if (null != initialTab) {
      obj = { section: "content", tab: tmp };
      const obj2 = { section: "content", tab: tmp };
    } else if ("styles" === defaultSection) {
      obj = { section: "styles" };
    } else {
      obj = { section: "content", tab: UserProfileSections.MAIN };
    }
    return obj;
  }), 2);
  route = tmp4[0];
  UserProfileSections = tmp6;
  const obj3 = initialTab;
  const tmp7 = "content" !== route.section || memo.includes(route.tab);
  if (!tmp7) {
    const obj4 = { section: "content", tab: UserProfileSections.MAIN };
    tmp4[1](obj4);
  }
  const items1 = [route, memo];
  return <redux.Provider value={obj3.useMemo(() => ({ route, availableTabs: memo, navigate }), items1)}>{children}</redux.Provider>;
}
