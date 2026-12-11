// Module ID: 19848
// Function ID: 19849
// Name: PlayableGameHeader
// Dependencies: [19, 17, 21, 5242, 575, 19849, 9551, 17113, 10442, 8100, 6940, 1113, 2]
// Exports: default

// Module 19848 (PlayableGameHeader)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import XSmallIcon2 from "XSmallIcon" /* 6940 */;
import IconButton2 from "IconButton" /* 8100 */;
import _mod9551 from "module_9551" /* 9551 */;
import virtual_currency_BalanceWidgetPill from "virtual_currency/BalanceWidgetPill" /* 10442 */;
import BountiesModalTimerDefault from "BountiesModalTimer" /* 17113 */;
import usePlayableRewardProgressDefault from "usePlayableRewardProgress" /* 19849 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
const View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { header: obj2, info: obj3 };
obj2 = { height: 56, flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: nativeDefault.space.PX_12, gap: nativeDefault.space.PX_12, paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { flexDirection: "row", alignItems: "center", gap: nativeDefault.space.PX_8, flex: 1, minWidth: 0 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/quests/native/PlayableGameHeader.tsx");

export default function PlayableGameHeader(playable) {
  let XSmallIcon;
  let intl;
  let isClaimed;
  let items;
  let items1;
  let obj5;
  let obj7;
  let onClose;
  let onTimerLayout;
  let remainingSeconds;
  let timerRef;
  playable = playable.playable;
  ({ onClose, timerRef, onTimerLayout } = playable);
  const tmp = closure_6();
  ({ remainingSeconds, isClaimed } = usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds));
  usePlayableRewardProgressDefault(playable.id, playable.rewardTimerSeconds);
  const obj2 = { style: tmp.header, children: items1 };
  const obj3 = { style: tmp.info, children: items };
  const obj4 = { ref: timerRef, onLayout: onTimerLayout, collapsable: false, children: React3(BountiesModalTimerDefault, obj5) };
  const obj = _mod9551;
  const balance = obj.useFetchVirtualCurrencyBalance().balance;
  obj5 = { isCompleted: isClaimed, totalSeconds: playable.rewardTimerSeconds, remainingSeconds };
  items = [React3(View, obj4), React3(virtual_currency_BalanceWidgetPill.BalanceWidgetPill, { balance })];
  items1 = [hasOwnProperty(View, obj3), ];
  const obj6 = { size: "sm", variant: "secondary-overlay", icon: React3(XSmallIcon, obj7), accessibilityLabel: intl.string(intl2.t.cpT0Cq), onPress: onClose };
  const IconButton = IconButton2.IconButton;
  obj7 = { size: "sm", color: nativeDefault.colors.CONTROL_OVERLAY_SECONDARY_TEXT_DEFAULT };
  XSmallIcon = XSmallIcon2.XSmallIcon;
  intl = intl2.intl;
  items1[1] = React3(IconButton, obj6);
  return hasOwnProperty(View, obj2);
};
export const PLAYABLE_HEADER_HEIGHT = 56;
