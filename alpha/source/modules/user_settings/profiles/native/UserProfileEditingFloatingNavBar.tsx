// Module ID: 16622
// Function ID: 16623
// Name: UserProfileEditingFloatingNavBar
// Dependencies: [19, 8785, 21, 5957, 10071, 7666, 8899, 16560, 8900, 5813, 16561, 16623, 16658, 16659, 1113, 16661, 6985, 2]
// Exports: default

// Module 16622 (UserProfileEditingFloatingNavBar)
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5813 */;
import BaseIconImage2 from "BaseIconImage" /* 5957 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8900 */;
import AssetRegistryDefault from "AssetRegistry" /* 10071 */;
import UserProfileEditorV2Route from "UserProfileEditorV2Route" /* 16561 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 8785 */;
import Fragment from "Fragment" /* 21 */;
import size_mod from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let metroImportDefault;
let metroRequire;
function NitroWheelGradientIcon(size) {
  size = size.size;
  const obj = { source: AssetRegistryDefault, size };
  const BaseIconImage = BaseIconImage2.BaseIconImage;
  return metroRequire(BaseIconImage, obj);
}
({ TrackUserProfileEditActions: closure_4, UserProfileSections: hasOwnProperty } = Constants);
({ jsx: metroRequire, jsxs: metroImportDefault } = Fragment);
let size = size_mod;
let result = size.fileFinishedImporting("modules/user_settings/profiles/native/UserProfileEditingFloatingNavBar.tsx");

export default function UserProfileEditingFloatingNavBar(currentUser) {
  let intl;
  let intl2;
  let intl3;
  let intl4;
  let items3;
  let items4;
  currentUser = currentUser.currentUser;
  let analyticsLocations;
  let context;
  let tmp = context;
  const onHeightChange = currentUser.onHeightChange;
  analyticsLocations = analyticsLocations(context[5])().analyticsLocations;
  let tmp2 = currentUser;
  let obj = currentUser(context[6]);
  context = obj.useUserProfileAnalyticsContext().context;
  let obj2 = currentUser(context[7]);
  const userProfileEditorV2Route = obj2.useUserProfileEditorV2Route();
  const route = userProfileEditorV2Route.route;
  const navigate = userProfileEditorV2Route.navigate;
  const navModel = userProfileEditorV2Route.navModel;
  const actions = navModel.actions;
  let tmp4 = navModel.sections.length > 0;
  const actions2 = navModel.actions;
  const hasItem = actions.includes("preview");
  const items = [navigate];
  const hasItem1 = actions2.includes("tryNitro");
  const items1 = [navigate, route];
  const callback = route.useCallback(() => navigate({ section: "styles" }), items);
  const items2 = [analyticsLocations, context, currentUser.id, route];
  const callback1 = route.useCallback(() => {
    let tmp2 = route;
    const tmp = navigate;
    if ("content" !== route.section) {
      tmp2 = { section: "content", tab: hasOwnProperty.MAIN };
      const obj = { section: "content", tab: hasOwnProperty.MAIN };
    }
    return tmp(tmp2);
  }, items1);
  const callback2 = route.useCallback(() => {
    let obj3;
    const obj = { userId: currentUser.id, analyticsLocations, action: navigate.PRESS_PREVIEW_PROFILE };
    const trackUserProfileEditAction = UserProfileAnalyticsUtils.trackUserProfileEditAction;
    UserProfileAnalyticsUtils;
    const merged = Object.assign(context);
    const result = trackUserProfileEditAction(obj);
    const obj2 = { userId: currentUser.id, isPreviewingChanges: true, sourceAnalyticsLocations: analyticsLocations, initialSection: obj3.getProfileSectionForRoute(route) };
    const tmp4 = showUserProfileActionSheetDefault;
    const merged1 = Object.assign(context);
    obj3 = UserProfileEditorV2Route;
    tmp4(obj2);
  }, items2);
  const callback3 = route.useCallback(() => {
    const obj = currentUser(context[11]);
    return obj.openPremiumTryItOutModal();
  }, []);
  let obj3 = { onHeightChange, children: items4 };
  let tmp11Result = null;
  const tmp12 = analyticsLocations(context[12]);
  if (tmp4) {
    const obj4 = { children: items3 };
    const FloatingNavBarTabList = tmp2(tmp[12]).FloatingNavBarTabList;
    const obj5 = { IconComponent: tmp2(tmp[13]).PaintbrushThickIcon, label: intl.string(tmp2(tmp[14]).t.PMozzN), selected: "styles" === route.section, onPress: callback };
    const FloatingNavBarTabButton = tmp2(tmp[12]).FloatingNavBarTabButton;
    intl = tmp2(tmp[14]).intl;
    items3 = [closure_6(FloatingNavBarTabButton, obj5), ];
    const obj6 = { IconComponent: tmp2(tmp[15]).GridVerticalIcon, label: intl2.string(tmp2(tmp[14]).t.b0ZhjS), selected: "content" === route.section, onPress: callback1 };
    const FloatingNavBarTabButton2 = tmp2(tmp[12]).FloatingNavBarTabButton;
    intl2 = tmp2(tmp[14]).intl;
    items3[1] = closure_6(FloatingNavBarTabButton2, obj6);
    tmp11Result = tmp11(FloatingNavBarTabList, obj4);
  }
  items4 = [tmp11Result, , ];
  let tmp15 = null;
  if (hasItem) {
    const obj7 = { IconComponent: tmp2(tmp[16]).EyeIcon, label: intl3.string(tmp2(tmp[14]).t.w4582O), onPress: callback2 };
    const FloatingNavBarButton = tmp2(tmp[12]).FloatingNavBarButton;
    intl3 = tmp2(tmp[14]).intl;
    tmp15 = closure_6(FloatingNavBarButton, obj7);
  }
  items4[1] = tmp15;
  let tmp17 = null;
  if (hasItem1) {
    const obj8 = { IconComponent: NitroWheelGradientIcon, label: intl4.string(tmp2(tmp[14]).t["5IJNK3"]), onPress: callback3 };
    const FloatingNavBarButton2 = tmp2(tmp[12]).FloatingNavBarButton;
    intl4 = tmp2(tmp[14]).intl;
    tmp17 = closure_6(FloatingNavBarButton2, obj8);
  }
  items4[2] = tmp17;
  return closure_7(tmp12, obj3);
};
