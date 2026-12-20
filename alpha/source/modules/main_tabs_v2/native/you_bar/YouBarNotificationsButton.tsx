// Module ID: 19067
// Function ID: 19068
// Name: YouBarNotificationsButton
// Dependencies: [19, 17, 11876, 17548, 21, 5299, 575, 16916, 1661, 5838, 504, 5738, 11871, 11872, 18975, 7761, 5445, 1114, 9346, 19064, 8173, 1189, 2]

// Module 19067 (YouBarNotificationsButton)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import RootNavigationRef from "RootNavigationRef" /* 5445 */;
import AnalyticsLocationDefault from "AnalyticsLocation" /* 7761 */;
import trackNavButtonClickedDefault from "trackNavButtonClicked" /* 18975 */;
import react from "react" /* 19 */;
import SavedMessagesStore from "SavedMessagesStore" /* 11876 */;
import YouBarConstants from "YouBarConstants" /* 17548 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5299 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let _require, importDefault;

let YOU_BAR_BUTTON_ICON_SIZE;
let c9;
let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let View = react_native.View;
({ YOU_BAR_SPRING_CONFIG: metroRequire, YOU_BAR_BUTTON_HIT_SLOP: metroImportDefault, YOU_BAR_BUTTON_ICON_SIZE } = YouBarConstants);
({ jsx: metroImportAll, jsxs: c9 } = Fragment);
let obj = { icon: { width: YOU_BAR_BUTTON_ICON_SIZE, height: YOU_BAR_BUTTON_ICON_SIZE }, iconContainer: { display: "flex", flexDirection: "row", alignItems: "center" }, overdueReminderDot: obj2 };
obj2 = { backgroundColor: nativeDefault.colors.BACKGROUND_FEEDBACK_NOTIFICATION };
let closure_10 = createStyles.createStyles(obj);
let closure_11 = { code: "(function YouBarNotificationsButtonTsx1(){let[withSpring,badgeCount,YOU_BAR_SPRING_CONFIG,workletTokensSpacePx4]=this.__closure;return{transform:[{scaleX:withSpring(badgeCount>0?1:0,YOU_BAR_SPRING_CONFIG)}],marginLeft:withSpring(badgeCount>0?workletTokensSpacePx4:0,YOU_BAR_SPRING_CONFIG),opacity:withSpring(badgeCount>0?1:0,YOU_BAR_SPRING_CONFIG)};})" };
const memoResult = react.memo(function YouBarNotificationsButton(hasNameplate) {
  let badgeCount;
  let hasDotBadge;
  let items7;
  let obj5;
  let overdueMessageReminderCount;
  let str;
  let str4;
  let tmp10;
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  hasNameplate = hasNameplate.hasNameplate;
  importDefault = undefined;
  let callback;
  let callback1;
  let tmp = closure_10();
  const value = require("useNotificationsTabBadge")().value;
  _require = value;
  const PX_4 = require("native").space.PX_4;
  let items = [closure_11, , , , ];
  const useAnimatedStyle = require("module_1661").useAnimatedStyle;
  require("module_1661");
  items[1] = require("spring/spring").withSpring;
  items[2] = value;
  items[3] = closure_6;
  items[4] = PX_4;
  _require = undefined;
  let c1;
  let c2;
  let c3;
  [tmp6, tmp7, tmp8, tmp9, tmp10] = items;
  const tmp2 = importDefault;
  class YouBarNotificationsButtonTsx1 {
    constructor() {
      let items;
      let num2;
      let num3;
      let num = 0;
      if (c1 > 0) {
        num = 1;
      }
      const obj = { transform: items, marginLeft: _undefined(num2, c2), opacity: _undefined(num3, c2) };
      items = [{ scaleX: _undefined(num, c2) }];
      num2 = 0;
      ({ scaleX: _undefined(num, c2) });
      if (c1 > 0) {
        num2 = c3;
      }
      num3 = 0;
      if (c1 > 0) {
        num3 = 1;
      }
      return obj;
    }
  }
  const items1 = [tmp7, tmp8, tmp9, tmp10];
  YouBarNotificationsButtonTsx1.__closure = items1;
  YouBarNotificationsButtonTsx1.__workletHash = 6482947619822;
  YouBarNotificationsButtonTsx1.__initData = tmp6;
  const animatedStyle = useAnimatedStyle(YouBarNotificationsButtonTsx1);
  const items2 = [SavedMessagesStore];
  const tmp4Result = require("get initialized");
  const stateFromStores = tmp4Result.useStateFromStores(items2, () => overdueMessageReminderCount.getOverdueMessageReminderCount());
  importDefault = tmp13;
  callback = callback1.useCallback(() => {
    const obj = badgeCount(callback[11]);
    const result = obj.triggerHapticFeedback(badgeCount(callback[11]).HapticFeedbackTypes.SOFT);
    const obj2 = badgeCount(callback[12]);
    obj2.showForLaterModal(badgeCount(callback[13]).SavedMessageSortTypes.BOOKMARK);
  }, []);
  const items3 = [value, stateFromStores > 0 && 0 === value];
  callback1 = callback1.useCallback((gesture) => {
    const obj = { location: AnalyticsLocationDefault.YOU_BAR, button: "notifications", badgeCount, hasDotBadge, gesture };
    const tmp = trackNavButtonClickedDefault;
    return tmp(obj);
  }, items3);
  const items4 = [callback1];
  const items5 = [callback1, callback];
  const callback2 = callback1.useCallback(() => {
    callback1("tap");
    const obj = RootNavigationRef;
    const rootNavigationRef = obj.getRootNavigationRef();
    if (null != rootNavigationRef) {
      rootNavigationRef.navigate("notifications", { inNestedNavigator: true });
    }
  }, items4);
  const callback3 = callback1.useCallback(() => {
    callback1("long_press");
    callback();
  }, items5);
  const items6 = [callback];
  const memo = callback1.useMemo(() => {
    let intl;
    const obj = { name: "open-bookmarks", label: intl.string(badgeCount(callback[17]).t["2pAkDA"]) };
    intl = badgeCount(callback[17]).intl;
    const items = [obj];
    return items;
  }, []);
  const callback4 = callback1.useCallback((nativeEvent) => {
    if ("open-bookmarks" === nativeEvent.nativeEvent.actionName) {
      callback();
    }
  }, items6);
  let obj = { size: "custom", style: tmp.icon, color: str };
  str = undefined;
  const BellIcon = tmp4(tmp3[18]).BellIcon;
  if (hasNameplate) {
    str = "white";
  }
  const tmp20Result = closure_8(BellIcon, obj);
  let intl = tmp4(tmp3[17]).intl;
  const formatToPlainStringResult = intl.formatToPlainString(require("intl").t.kedGua, { count: value });
  let combined = formatToPlainStringResult;
  if (stateFromStores > 0 && 0 === value) {
    const intl2 = tmp4(tmp3[17]).intl;
    let obj2 = { count: stateFromStores };
    const _HermesInternal = HermesInternal;
    combined = "" + formatToPlainStringResult + ", " + intl2.formatToPlainString(tmp4(tmp3[17]).t.yBmFPA, obj2);
  }
  const YouBarButtonContainer = tmp4(tmp3[19]).YouBarButtonContainer;
  const obj3 = { accessibilityLabel: combined, accessibilityActions: memo, onAccessibilityAction: callback4, variant: str4, size: "sm", icon: closure_9(View, obj5), onPress: callback2, onLongPress: callback3, hitSlop };
  str4 = "secondary-overlay";
  const IconButton = tmp4(tmp3[20]).IconButton;
  if (!hasNameplate) {
    let str5 = "tertiary";
    if (value > 0) {
      str5 = "secondary";
    }
    str4 = str5;
  }
  obj5 = { style: tmp.iconContainer, children: items7 };
  items7 = [, ];
  const obj4 = { children: closure_8(IconButton, obj3) };
  const obj6 = { icon: tmp20Result, hasBadge: stateFromStores > 0 && 0 === value, badgeStyle: tmp.overdueReminderDot };
  items7[0] = closure_8(require("YouBarButton").YouBarButtonIcon, obj6);
  const obj7 = { style: animatedStyle, children: closure_8(require("native").Badge, { value }) };
  View = tmp2(tmp3[8]).View;
  items7[1] = closure_8(View, obj7);
  return closure_8(YouBarButtonContainer, obj4);
});
let result = size.fileFinishedImporting("modules/main_tabs_v2/native/you_bar/YouBarNotificationsButton.tsx");

export default memoResult;
