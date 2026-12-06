// Module ID: 18419
// Function ID: 18420
// Name: WaterwheelsDiscoverGameAddButton
// Dependencies: [19, 2145, 8922, 18420, 21, 504, 18421, 1113, 2682, 5618, 5898, 5195, 18422, 8038, 7578, 13682, 2]
// Exports: default

// Module 18419 (WaterwheelsDiscoverGameAddButton)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1113 */;
import _modDef2682 from "module_2682" /* 2682 */;
import AccessibilityAnnouncer3 from "AccessibilityAnnouncer" /* 5195 */;
import HapticUtils from "HapticUtils" /* 5618 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5898 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18420 */;
import InterestPickerGameAvailability from "InterestPickerGameAvailability" /* 18421 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18422 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2145 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8922 */;
import size from "module_2" /* 2 */;

const MAX_SELECTIONS = InterestGamePickerConstants.MAX_SELECTIONS;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx");

export default function WaterwheelsDiscoverGameAddButton(gameId) {
  let PlusMediumIcon;
  let added;
  let formatToPlainString;
  let full;
  let handlePress;
  let tmp6;
  let tmp7;
  let tmp8;
  gameId = gameId.gameId;
  const gameName = gameId.gameName;
  const onAdded = gameId.onAdded;
  let tmp2 = onAdded;
  let obj = gameId(onAdded[5]);
  let items = [InterestPickerSessionStore];
  const items1 = [gameId];
  const stateFromStoresObject = obj.useStateFromStoresObject(items, () => {
    const picks = InterestPickerSessionStore.getPicks();
    const obj = { added: picks.includes(gameId), full: picks.length >= MAX_SELECTIONS };
    return obj;
  }, items1);
  ({ added, full } = stateFromStoresObject);
  let obj2 = gameId(onAdded[5]);
  const items2 = [GameStore];
  const items3 = [gameId];
  const stateFromStores = obj2.useStateFromStores(items2, () => {
    const game = GameStore.getGame(gameId);
    let tmp3 = !GameStore.hasNoData(gameId);
    GameStore.hasNoData(gameId);
    if (tmp3) {
      let result = null == game;
      if (!result) {
        const obj = InterestPickerGameAvailability;
        result = obj.isInterestPickerGameAvailable(game);
      }
      tmp3 = result;
    }
    return tmp3;
  }, items3);
  const IconButton = gameId(onAdded[13]).IconButton;
  if (added) {
    PlusMediumIcon = tmp(tmp2[14]).CheckmarkSmallIcon;
  } else {
    PlusMediumIcon = tmp(tmp2[15]).PlusMediumIcon;
  }
  let obj3 = { size: "sm", variant: "secondary", icon: tmp5(PlusMediumIcon, {}), accessibilityLabel: formatToPlainString(added ? tmp6["4N+QTM"] : tmp6.zNyrm8, { game: gameName }), accessibilityState: { selected: added }, disabled: tmp7, onPress: handlePress, onPressDisabled: tmp8 };
  let intl = tmp(tmp2[7]).intl;
  formatToPlainString = intl.formatToPlainString;
  tmp6 = gameName(tmp2[8]);
  handlePress = function handlePress() {
    const picks = InterestPickerSessionStore.getPicks();
    const tmp2 = gameId;
    if (!picks.includes(gameId)) {
      if (picks.length >= MAX_SELECTIONS) {
        const intl = intl3.intl;
        const obj = { max: tmp3 };
        const formatToPlainStringResult = intl.formatToPlainString(_modDef2682.EKVE9x, obj);
        const obj2 = HapticUtils;
        const result = obj2.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
        const obj4 = { text: formatToPlainStringResult };
        const obj3 = ToastActionCreatorsDefault;
        obj3.open("WATERWHEELS_DISCOVER_GAME_LIMIT", obj4);
        const AccessibilityAnnouncer = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        AccessibilityAnnouncer.announce(formatToPlainStringResult);
      } else {
        const items = [];
        items[HermesBuiltin.arraySpread(items, picks, 0)] = tmp2;
        const obj5 = InterestPickerActionCreators;
        const result1 = obj5.setInterestPickerPicks(items);
        onAdded();
        const AccessibilityAnnouncer2 = AccessibilityAnnouncer3.AccessibilityAnnouncer;
        const announce = AccessibilityAnnouncer2.announce;
        const intl2 = intl3.intl;
        const obj6 = { game: gameName };
        announce(intl2.formatToPlainString(_modDef2682["4N+QTM"], obj6));
      }
    }
  };
  tmp8 = undefined;
  tmp7 = added || full || !stateFromStores;
  if (!added) {
    if (stateFromStores) {
      if (full) {
        tmp8 = handlePress;
      }
    }
  }
  return jsx(IconButton, obj3);
};
