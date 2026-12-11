// Module ID: 16697
// Function ID: 16698
// Name: UserProfileEditFormTabs
// Dependencies: [32, 19, 17, 10438, 8785, 7718, 21, 5242, 575, 16696, 8880, 14975, 7849, 14983, 1659, 1113, 16617, 16619, 14966, 15880, 16621, 2]

// Module 16697 (UserProfileEditFormTabs)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1113 */;
import Constants from "Constants" /* 7718 */;
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 7849 */;
import Constants2 from "Constants" /* 8785 */;
import UserProfileWidgetsBoardDefault from "UserProfileWidgetsBoard" /* 14966 */;
import UserProfileWidgetsEmptyStateDefault from "UserProfileWidgetsEmptyState" /* 15880 */;
import UserProfileWidgetEditingHeaderDefault from "UserProfileWidgetEditingHeader" /* 16617 */;
import UserProfileClipsWidgetNoticeDefault from "UserProfileClipsWidgetNotice" /* 16619 */;
import reactDefault from "react" /* 16696 */;
import _slicedToArray_mod from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import ProfileCustomizationNavigationStore from "ProfileCustomizationNavigationStore" /* 10438 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let dependencyMap;

let c10;
let c9;
let metroImportAll;
let obj2;
let tmp;
const UserProfileClipsWidgetNotice = tmp(16619);
function MainPage() {
  const tmp = closure_11();
  const obj = { style: tmp.page, children: react.useContext(reactDefault) };
  return metroImportAll(View, obj);
}
let _slicedToArray = _slicedToArray_mod;
const View = react_native.View;
const UserProfileSections = Constants2.UserProfileSections;
const PROFILE_SIDE_PADDING = Constants.PROFILE_SIDE_PADDING;
({ jsx: metroImportAll, Fragment: c9, jsxs: c10 } = Fragment);
let obj = { tabbedContainer: { marginHorizontal: -PROFILE_SIDE_PADDING }, page: obj2 };
obj2 = { paddingHorizontal: PROFILE_SIDE_PADDING, paddingTop: nativeDefault.space.PX_24, gap: nativeDefault.space.PX_16 };
let closure_11 = createStyles.createStyles(obj);
let closure_13 = { code: "(function UserProfileEditFormTabsTsx1(){let[visiblePageRange,BOARD_TAB_INDEX]=this.__closure;return visiblePageRange.get()[1]>=BOARD_TAB_INDEX;})" };
let closure_14 = { code: "(function UserProfileEditFormTabsTsx2(isOnScreen){let[isBoardTabOnScreen]=this.__closure;return isBoardTabOnScreen.set(isOnScreen);})" };
const memoResult = react.memo(function UserProfileEditFormTabs(userId) {
  let card;
  let first;
  let hasCustomProfileTheme;
  let initialTab;
  let isBoardTabOnScreen;
  let onStickyTabsLayout;
  let page;
  let scrollPosition;
  let scrollViewRef;
  let stickyTranslateY;
  let tmp13;
  let tmp14;
  let tmp15;
  let tmp16;
  let tmp17;
  let tmp7;
  userId = userId.userId;
  const containerBackground = userId.containerBackground;
  first = undefined;
  let arr;
  let closure_6;
  ({ initialTab, hasCustomProfileTheme, scrollPosition, scrollViewRef, isBoardTabOnScreen, stickyTranslateY, onStickyTabsLayout } = userId);
  let tmp = closure_11();
  dependencyMap = tmp;
  const tmp3 = dependencyMap;
  let tmp4 = containerBackground(8880)();
  _slicedToArray = tmp4;
  let num = 0;
  if (initialTab === UserProfileSections.WIDGETS) {
    num = 1;
  }
  let obj = first;
  [first, tmp7] = first.useState(num);
  arr = tmp2(14975)(userId);
  closure_6 = tmp8;
  let items = [arr];
  const memo = first.useMemo(() => arr.filter(UserProfileGameWidgetTypes.isGameWidget), items);
  let obj2 = userId(14983);
  const fetchSuggestedGames = obj2.useFetchSuggestedGames(true, memo);
  let items1 = [first];
  const layoutEffect = first.useLayoutEffect(() => {
    let MAIN;
    const setState = ProfileCustomizationNavigationStore.setState;
    if (1 === first) {
      MAIN = UserProfileSections.WIDGETS;
    } else {
      MAIN = UserProfileSections.MAIN;
    }
    setState({ editingTab: MAIN });
  }, items1);
  let obj3 = userId(1659);
  let items2 = [num, num];
  const sharedValue = obj3.useSharedValue(items2);
  let obj4 = userId(1659);
  const items3 = [closure_13, sharedValue, 1];
  let c0;
  let c1;
  [tmp13, tmp14, tmp15] = items3;
  class UserProfileEditFormTabsTsx1 {
    constructor() {
      return _undefined.get()[1] >= c1;
    }
  }
  const items4 = [tmp14, tmp15];
  UserProfileEditFormTabsTsx1.__closure = items4;
  UserProfileEditFormTabsTsx1.__workletHash = 12922555476013;
  UserProfileEditFormTabsTsx1.__initData = tmp13;
  const items5 = [closure_14, isBoardTabOnScreen];
  c0 = undefined;
  [tmp16, tmp17] = items5;
  class UserProfileEditFormTabsTsx2 {
    constructor(arg0) {
      return _undefined.set(arg0);
    }
  }
  const items6 = [tmp17];
  UserProfileEditFormTabsTsx2.__closure = items6;
  UserProfileEditFormTabsTsx2.__workletHash = 6535287831650;
  UserProfileEditFormTabsTsx2.__initData = tmp16;
  const animatedReaction = obj4.useAnimatedReaction(UserProfileEditFormTabsTsx1, UserProfileEditFormTabsTsx2);
  const items7 = [userId, first, tmp8, containerBackground, tmp.page, tmp4.card];
  const memo1 = obj.useMemo(() => {
    let intl;
    let intl2;
    let items1;
    let items2;
    let obj3;
    let tmp3Result;
    let tmp4;
    const obj = { id: UserProfileSections.MAIN, label: intl.string(intl3.t.LXw470), page: metroImportAll(MainPage, {}) };
    intl = intl3.intl;
    const items = [obj, ];
    const obj2 = { id: UserProfileSections.WIDGETS, label: intl2.string(intl3.t.laViwx), page: metroImportAll(tmp4, obj3) };
    intl2 = intl3.intl;
    obj3 = { style: page.page, children: tmp3Result };
    tmp4 = View;
    if (closure_6) {
      const obj4 = { children: items1 };
      items1 = [metroImportAll(UserProfileWidgetEditingHeaderDefault, {}), , ];
      const obj5 = { userId, variant: UserProfileClipsWidgetNotice.ClipsWidgetNoticeVariant.EDIT };
      const tmp10 = UserProfileClipsWidgetNoticeDefault;
      items1[1] = metroImportAll(tmp10, obj5);
      const obj6 = { userId, isVisible: 1 === first, isEditing: true, cardStyle: items2 };
      items2 = [card.card, ];
      const obj7 = { backgroundColor: containerBackground };
      items2[1] = obj7;
      items1[2] = metroImportAll(UserProfileWidgetsBoardDefault, obj6);
      tmp3Result = authStore(React4, obj4);
    } else {
      tmp3Result = tmp3(UserProfileWidgetsEmptyStateDefault, {});
    }
    items[1] = obj2;
    return items;
  }, items7);
  let obj5 = { style: tmp.tabbedContainer, items: memo1, initialIndex: num, onPageChange: tmp7, hasCustomProfileTheme, scrollPosition, scrollViewRef, stickyTranslateY, onStickyTabsLayout, visiblePageRange: sharedValue };
  return closure_8(containerBackground(16621), obj5);
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileEditFormTabs.tsx");

export default memoResult;
