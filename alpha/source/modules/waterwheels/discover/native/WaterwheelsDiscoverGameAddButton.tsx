// Module ID: 18269
// Function ID: 18270
// Name: WaterwheelsDiscoverGameAddButton
// Dependencies: [19, 8887, 18270, 21, 504, 1112, 2711, 5583, 5861, 5163, 18271, 8003, 6782, 13556, 2]
// Exports: default

// Module 18269 (WaterwheelsDiscoverGameAddButton)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1112 */;
import _modDef2711 from "module_2711" /* 2711 */;
import AccessibilityAnnouncer3 from "AccessibilityAnnouncer" /* 5163 */;
import HapticUtils from "HapticUtils" /* 5583 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5861 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18270 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18271 */;
import react from "react" /* 19 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8887 */;
import size from "module_2" /* 2 */;

let picks;

const MAX_SELECTIONS = InterestGamePickerConstants.MAX_SELECTIONS;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx");

export default function WaterwheelsDiscoverGameAddButton(gameId) {
  let PlusMediumIcon;
  let formatToPlainString;
  let handlePress;
  let tmp6;
  let tmp7;
  let tmp8;
  gameId = gameId.gameId;
  const gameName = gameId.gameName;
  let tmp2 = dependencyMap;
  let obj = gameId(504);
  let items = [InterestPickerSessionStore];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => picks.getPicks());
  const hasItem = stateFromStoresArray.includes(gameId);
  const tmp4 = stateFromStoresArray.length >= MAX_SELECTIONS;
  const IconButton = gameId(8003).IconButton;
  if (hasItem) {
    PlusMediumIcon = tmp(6782).CheckmarkLargeIcon;
  } else {
    PlusMediumIcon = tmp(13556).PlusMediumIcon;
  }
  let obj2 = { size: "sm", variant: "secondary", icon: tmp5(PlusMediumIcon, {}), accessibilityLabel: formatToPlainString(hasItem ? tmp6["4N+QTM"] : tmp6.zNyrm8, { game: gameName }), accessibilityState: { selected: hasItem }, disabled: tmp7, onPress: handlePress, onPressDisabled: tmp8 };
  let intl = tmp(1112).intl;
  formatToPlainString = intl.formatToPlainString;
  tmp6 = gameName(2711);
  handlePress = function handlePress() {
    picks = InterestPickerSessionStore.getPicks();
    const tmp2 = gameId;
    if (!picks.includes(gameId)) {
      if (picks.length >= MAX_SELECTIONS) {
        const intl = intl3.intl;
        const obj = { count: MAX_SELECTIONS, max: MAX_SELECTIONS };
        const formatToPlainStringResult = intl.formatToPlainString(_modDef2711.v9v0uY, obj);
        const obj2 = HapticUtils;
        const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
        const obj4 = { text: formatToPlainStringResult };
        const obj3 = ToastActionCreatorsDefault;
        obj3.open("INTEREST_GAME_PICKER_LIMIT", obj4);
        const AccessibilityAnnouncer = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(formatToPlainStringResult);
      } else {
        const items = [];
        items[HermesBuiltin.arraySpread(items, picks, 0)] = tmp2;
        const obj5 = InterestPickerActionCreators;
        const result1 = obj5.setInterestPickerPicks(items);
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer2.announce;
        const intl2 = intl3.intl;
        const obj6 = { game: gameName };
        announce(intl2.formatToPlainString(_modDef2711["4N+QTM"], obj6));
      }
    }
  };
  tmp8 = undefined;
  tmp7 = hasItem || tmp4;
  if (!hasItem) {
    tmp8 = handlePress;
  }
  return jsx(IconButton, obj2);
};
