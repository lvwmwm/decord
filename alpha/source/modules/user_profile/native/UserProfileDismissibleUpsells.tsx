// Module ID: 15759
// Function ID: 15760
// Name: UserProfileDismissibleUpsells
// Dependencies: [19, 17, 5022, 1248, 502, 1389, 8713, 5988, 5032, 21, 5186, 575, 1506, 5019, 15760, 15761, 504, 8827, 2179, 11345, 1188, 5707, 1113, 6808, 6883, 5721, 8687, 12983, 2]
// Exports: default

// Module 15759 (UserProfileDismissibleUpsells)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import Link from "Link" /* 1506 */;
import dismissible_content from "dismissible_content" /* 5019 */;
import DismissibleContentConstants from "DismissibleContentConstants" /* 5032 */;
import ColorConstants from "ColorConstants" /* 5988 */;
import Constants from "Constants" /* 8713 */;
import UserProfilePrivacyNotice from "UserProfilePrivacyNotice" /* 15760 */;
import react_mod from "react" /* 19 */;
import DismissibleContentFrameworkStore from "DismissibleContentFrameworkStore" /* 5022 */;
import ApexExperimentStore from "ApexExperimentStore" /* 1248 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import UserStore from "UserStore" /* 1389 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const UserProfilePrivacyNoticeDefault = UserProfilePrivacyNotice;
let navigation;

let closure_12;
let obj2;
let obj3;
let unpackModuleId;
function DismissOnBlur(dismissIfNeeded) {
  dismissIfNeeded = dismissIfNeeded.dismissIfNeeded;
  const obj = Link;
  navigation = obj.useNavigation();
  const items = [dismissIfNeeded, navigation];
  const obj2 = Link;
  const focusEffect = obj2.useFocusEffect(react.useCallback(() => {
    let focused;
    return () => {
      if (!focused.isFocused()) {
        dismissIfNeeded();
      }
    };
  }, items));
  return null;
}
function DismissAfterFirstView(markAsDismissed) {
  let ref;
  markAsDismissed = markAsDismissed.markAsDismissed;
  const didDismissRef = markAsDismissed.didDismissRef;
  const shouldAutoDismissRef = markAsDismissed.shouldAutoDismissRef;
  react = undefined;
  const dismissOnBlur = markAsDismissed.dismissOnBlur;
  react = react.useRef(markAsDismissed);
  const ref2 = react.useRef(0);
  const items = [markAsDismissed];
  const effect = react.useEffect(() => {
    ref.current = markAsDismissed;
  }, items);
  const items1 = [didDismissRef, shouldAutoDismissRef];
  const dismissIfNeeded = react.useCallback(() => {
    let current = shouldAutoDismissRef.current && !didDismissRef.current;
    if (current) {
      const lastDismissed = DismissibleContentFrameworkStore.lastDismissed;
      let content;
      if (lastDismissed != null) {
        content = lastDismissed.content;
      }
      current = content !== dismissible_content.DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS;
    }
    if (current) {
      didDismissRef.current = true;
      ref.current(ContentDismissActionType.AUTO_DISMISS, true);
    }
  }, items1);
  const items2 = [dismissIfNeeded];
  const callback1 = react.useCallback((arg0) => {
    if (ref2.current === arg0) {
      callback();
    }
  }, items2);
  const items3 = [callback1];
  const effect1 = react.useEffect(() => {
    const sum = ref2.current + 1;
    ref2.current = sum;
    markAsDismissed = sum;
    return () => {
      queueMicrotask(() => callback1(closure_1_0));
    };
  }, items3);
  let tmp5 = null;
  if (dismissOnBlur) {
    const obj = { dismissIfNeeded };
    tmp5 = closure_11(DismissOnBlur, obj);
  }
  return tmp5;
}
function EligibleUserProfileDismissibleUpsells(navigateToShop) {
  let dismissOnBlur;
  let items6;
  navigateToShop = navigateToShop.navigateToShop;
  const navigateToPremium = navigateToShop.navigateToPremium;
  ({ hasCustomProfileTheme: dependencyMap, dismissOnBlur } = navigateToShop);
  if (dismissOnBlur === undefined) {
    dismissOnBlur = false;
  }
  let shouldAutoDismissRef;
  let didDismissRef;
  let currentUser;
  let trackUserProfileAction;
  let closure_10;
  let onPress;
  let closure_12;
  let colors;
  let tmp2 = dependencyMap;
  let tmp = navigateToPremium;
  let obj = navigateToPremium(15761);
  const dismissOnNavigation = obj.useConfig({ location: "UserProfileDismissibleUpsells" }).dismissOnNavigation;
  let obj2 = navigateToShop(504);
  let items = [shouldAutoDismissRef, didDismissRef];
  const stateFromStores = obj2.useStateFromStores(items, () => shouldAutoDismissRef.hasLoaded(didDismissRef.getId()));
  let obj3 = dismissOnBlur;
  let tmp5 = stateFromStores;
  const useRef = dismissOnBlur.useRef;
  if (stateFromStores) {
    tmp5 = dismissOnNavigation;
  }
  shouldAutoDismissRef = useRef(tmp5);
  let items1 = [stateFromStores, dismissOnNavigation];
  const layoutEffect = obj3.useLayoutEffect(() => {
    let tmp2 = stateFromStores;
    const tmp = shouldAutoDismissRef;
    if (stateFromStores) {
      tmp2 = dismissOnNavigation;
    }
    tmp.current = tmp2;
  }, items1);
  didDismissRef = obj3.useRef(false);
  currentUser = closure_14();
  const tmp3Result = navigateToShop(8827);
  trackUserProfileAction = tmp3Result.useUserProfileAnalyticsContext().trackUserProfileAction;
  let items2 = [currentUser];
  const tmp3Result3 = navigateToShop(504);
  const stateFromStores1 = tmp3Result3.useStateFromStores(items2, () => currentUser.getCurrentUser());
  const tmp3Result4 = navigateToShop(2179);
  closure_10 = tmp3Result4.isPremium(stateFromStores1);
  const items3 = [navigateToShop, trackUserProfileAction];
  onPress = obj3.useCallback(() => {
    const obj = { action: TrackUserProfileActions.VISIT_SHOP };
    trackUserProfileAction(obj);
    navigateToShop();
  }, items3);
  const items4 = [navigateToPremium, trackUserProfileAction];
  closure_12 = obj3.useCallback(() => {
    const obj = { action: TrackUserProfileActions.GET_PREMIUM };
    trackUserProfileAction(obj);
    navigateToPremium();
  }, items4);
  const items5 = [navigateToPremium, trackUserProfileAction];
  colors = obj3.useCallback(() => {
    const obj = { action: TrackUserProfileActions.VIEW_PREMIUM_PERKS };
    trackUserProfileAction(obj);
    navigateToPremium();
  }, items5);
  let tmp8 = null;
  if (stateFromStores) {
    let obj4 = {
      contentTypes: items6,
      children(markAsDismissed) {
          let Button;
          let Button2;
          let intl;
          let intl2;
          let intl4;
          let items;
          let items1;
          let items2;
          let obj;
          let obj10;
          let obj12;
          markAsDismissed = markAsDismissed.markAsDismissed;
          let tmp16Result2 = null;
          if (markAsDismissed.visibleContent === navigateToShop(dependencyMap[13]).DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS) {
            let stringResult;
            const obj2 = { borderWidth: 2, direction: navigateToShop(dependencyMap[20]).GradientBorder.Direction.VERTICAL, colors, borderRadius: navigateToPremium(dependencyMap[11]).radii.lg, children: closure_12(dismissOnNavigation, obj) };
            const GradientBorder = tmp(tmp2[20]).GradientBorder;
            const obj3 = {};
            const merged = Object.assign(currentUser.upsellContainer);
            obj = { style: obj3, children: items };
            const tmp4 = dependencyMap ? currentUser.customProfileThemeUpsellContainer : {};
            const merged1 = Object.assign(tmp4);
            let tmp16Result = dismissOnNavigation;
            if (tmp16Result) {
              const obj4 = { markAsDismissed, didDismissRef, shouldAutoDismissRef, dismissOnBlur };
              tmp16Result = tmp16(DismissAfterFirstView, obj4);
            }
            items = [tmp16Result, , ];
            const obj5 = { style: currentUser.header, children: items1 };
            const obj6 = { accessibilityRole: "header", variant: "body-sm/semibold", children: intl.string(navigateToShop(dependencyMap[22]).t.EIYbj6) };
            const Text = tmp(tmp2[21]).Text;
            intl = tmp(tmp2[22]).intl;
            items1 = [onPress(Text, obj6), ];
            const obj7 = {
              accessibilityRole: "button",
              accessibilityLabel: intl2.string(navigateToShop(dependencyMap[22]).t["6Xcq+Y"]),
              onPress() {
                  didDismissRef.current = true;
                  markAsDismissed(ContentDismissActionType.USER_DISMISS);
                },
              children: onPress(navigateToShop(dependencyMap[24]).XSmallIcon, { size: "sm" })
            };
            const PressableOpacity = tmp(tmp2[23]).PressableOpacity;
            intl2 = tmp(tmp2[22]).intl;
            items1[1] = onPress(PressableOpacity, obj7);
            items[1] = closure_12(dismissOnNavigation, obj5);
            const obj8 = { style: currentUser.upsellButtonsContainer, children: items2 };
            const obj9 = { style: currentUser.upsellButton, children: onPress(Button, obj10) };
            Button = tmp(tmp2[25]).Button;
            const intl3 = tmp(tmp2[22]).intl;
            const string = intl3.string;
            const t = tmp(tmp2[22]).t;
            if (closure_10) {
              stringResult = string(t["0Q61kF"]);
            } else {
              stringResult = string(t.x6rkDp);
            }
            obj10 = { text: stringResult, onPress: closure_10 ? colors : closure_12, icon: onPress(navigateToShop(dependencyMap[26]).NitroWheelIcon, { size: "sm" }), iconPosition: "start", variant: "secondary", shiny: true };
            items2 = [onPress(dismissOnNavigation, obj9), ];
            const obj11 = { style: currentUser.upsellButton, children: onPress(Button2, obj12) };
            obj12 = { text: intl4.string(navigateToShop(dependencyMap[22]).t.pWG4ze), onPress, icon: onPress(navigateToShop(dependencyMap[27]).ShopIcon, { size: "sm" }), iconPosition: "start", variant: "secondary" };
            Button2 = tmp(tmp2[25]).Button;
            intl4 = tmp(tmp2[22]).intl;
            items2[1] = onPress(dismissOnNavigation, obj11);
            items[2] = closure_12(dismissOnNavigation, obj8);
            tmp16Result2 = tmp16(GradientBorder, obj2);
          }
          return tmp16Result2;
        }
    };
    items6 = [];
    const tmpResult = tmp(11345);
    items6[0] = navigateToShop(5019).DismissibleContent.USER_PROFILE_PREMIUM_AND_SHOP_ENTRY_POINTS;
    tmp8 = onPress(tmpResult, obj4);
  }
  return tmp8;
}
let react = react_mod;
const View = react_native.View;
const TrackUserProfileActions = Constants.TrackUserProfileActions;
const Gradients = ColorConstants.Gradients;
const ContentDismissActionType = DismissibleContentConstants.ContentDismissActionType;
({ jsx: unpackModuleId, jsxs: closure_12 } = Fragment);
let items = [...Gradients.PREMIUM_GUILD];
let closure_13 = items.reverse();
let createStyles = createStyles_mod;
let obj = { upsellContainer: obj2, customProfileThemeUpsellContainer: obj3, header: { display: "flex", flexDirection: "row", justifyContent: "space-between", alignItems: "center" }, upsellButtonsContainer: { display: "flex", flexDirection: "row", justifyContent: "space-between", flexWrap: "wrap", gap: 10, marginTop: 12 }, upsellButton: { flex: 1 } };
obj2 = { paddingVertical: 16, paddingHorizontal: 12, borderRadius: nativeDefault.radii.lg, backgroundColor: nativeDefault.colors.BACKGROUND_SURFACE_HIGH };
createStyles = createStyles.createStyles;
obj3 = { backgroundColor: nativeDefault.colors.PROFILE_GRADIENT_OVERLAY_SYNCED_WITH_USER_THEME };
let closure_14 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileDismissibleUpsells.tsx");

export default function UserProfileDismissibleUpsells(arg0) {
  let tmp2Result;
  const obj = UserProfilePrivacyNotice;
  if (obj.useIsPrivacyNoticeVisible()) {
    tmp2Result = tmp2(UserProfilePrivacyNoticeDefault, {});
  } else {
    const obj2 = {};
    const merged = Object.assign(arg0);
    tmp2Result = tmp2(EligibleUserProfileDismissibleUpsells, obj2);
  }
  return tmp2Result;
};
