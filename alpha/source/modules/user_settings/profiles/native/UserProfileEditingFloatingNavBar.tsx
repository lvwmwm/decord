// Module ID: 16504
// Function ID: 16505
// Name: UserProfileEditingFloatingNavBar
// Dependencies: [19, 8722, 21, 5906, 10011, 7613, 8836, 16470, 2179, 8837, 5762, 16471, 16505, 16546, 16547, 1113, 16549, 6932, 2]
// Exports: default

// Module 16504 (UserProfileEditingFloatingNavBar)
import showUserProfileActionSheetDefault from "showUserProfileActionSheet" /* 5762 */;
import BaseIconImage2 from "BaseIconImage" /* 5906 */;
import UserProfileAnalyticsUtils from "UserProfileAnalyticsUtils" /* 8837 */;
import AssetRegistryDefault from "AssetRegistry" /* 10011 */;
import UserProfileEditorV2Route from "UserProfileEditorV2Route" /* 16471 */;
import react from "react" /* 19 */;
import Constants from "Constants" /* 8722 */;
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
  const isGuildProfile = currentUser.isGuildProfile;
  let analyticsLocations;
  let context;
  let tmp = analyticsLocations;
  let tmp2 = context;
  const onHeightChange = currentUser.onHeightChange;
  analyticsLocations = analyticsLocations(context[5])().analyticsLocations;
  let obj = currentUser(context[6]);
  context = obj.useUserProfileAnalyticsContext().context;
  let obj2 = currentUser(context[7]);
  const userProfileEditorV2Route = obj2.useUserProfileEditorV2Route();
  const route = userProfileEditorV2Route.route;
  const navigate = userProfileEditorV2Route.navigate;
  let tmp5 = !isGuildProfile;
  if (tmp5) {
    const tmpResult = tmp(tmp2[8]);
    tmp5 = !tmpResult.canUsePremiumProfileCustomization(currentUser);
  }
  const items = [navigate];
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
    const obj = currentUser(context[12]);
    return obj.openPremiumTryItOutModal();
  }, []);
  let obj3 = { onHeightChange, children: items4 };
  const obj4 = { children: items3 };
  const tmpResult2 = tmp(tmp2[13]);
  const FloatingNavBarTabList = tmp3(tmp2[13]).FloatingNavBarTabList;
  const obj5 = { IconComponent: currentUser(tmp2[14]).PaintbrushThickIcon, label: intl.string(currentUser(tmp2[15]).t.PMozzN), selected: "styles" === route.section, onPress: callback };
  const FloatingNavBarTabButton = tmp3(tmp2[13]).FloatingNavBarTabButton;
  intl = tmp3(tmp2[15]).intl;
  items3 = [closure_6(FloatingNavBarTabButton, obj5), ];
  const obj6 = { IconComponent: currentUser(tmp2[16]).GridVerticalIcon, label: intl2.string(currentUser(tmp2[15]).t.b0ZhjS), selected: "content" === route.section, onPress: callback1 };
  const FloatingNavBarTabButton2 = tmp3(tmp2[13]).FloatingNavBarTabButton;
  intl2 = tmp3(tmp2[15]).intl;
  items3[1] = closure_6(FloatingNavBarTabButton2, obj6);
  items4 = [closure_7(FloatingNavBarTabList, obj4), , ];
  let tmp12Result = null;
  const tmp10 = closure_7;
  if (!isGuildProfile) {
    const obj7 = { IconComponent: currentUser(tmp2[17]).EyeIcon, label: intl3.string(currentUser(tmp2[15]).t.w4582O), onPress: callback2 };
    const FloatingNavBarButton = tmp3(tmp2[13]).FloatingNavBarButton;
    intl3 = tmp3(tmp2[15]).intl;
    tmp12Result = tmp12(FloatingNavBarButton, obj7);
  }
  items4[1] = tmp12Result;
  let tmp12Result2 = null;
  if (tmp5) {
    const obj8 = { IconComponent: NitroWheelGradientIcon, label: intl4.string(currentUser(tmp2[15]).t["5IJNK3"]), onPress: callback3 };
    const FloatingNavBarButton2 = tmp3(tmp2[13]).FloatingNavBarButton;
    intl4 = tmp3(tmp2[15]).intl;
    tmp12Result2 = tmp12(FloatingNavBarButton2, obj8);
  }
  items4[2] = tmp12Result2;
  return tmp10(tmpResult2, obj3);
};
