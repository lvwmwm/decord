// Module ID: 18334
// Function ID: 18335
// Name: WaterwheelsDiscoverGameAddButton
// Dependencies: [19, 2145, 8950, 18335, 21, 504, 18336, 1113, 2712, 5647, 5925, 5227, 18337, 8068, 7603, 13622, 2]
// Exports: default

// Module 18334 (WaterwheelsDiscoverGameAddButton)
import Fragment from "Fragment" /* 21 */;
import intl3 from "intl" /* 1113 */;
import _modDef2712 from "module_2712" /* 2712 */;
import AccessibilityAnnouncer3 from "AccessibilityAnnouncer" /* 5227 */;
import HapticUtils from "HapticUtils" /* 5647 */;
import ToastActionCreatorsDefault from "ToastActionCreators" /* 5925 */;
import InterestGamePickerConstants from "InterestGamePickerConstants" /* 18335 */;
import InterestPickerGameAvailability from "InterestPickerGameAvailability" /* 18336 */;
import InterestPickerActionCreators from "InterestPickerActionCreators" /* 18337 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2145 */;
import InterestPickerSessionStore from "InterestPickerSessionStore" /* 8950 */;
import size from "module_2" /* 2 */;

let picks;

const MAX_SELECTIONS = InterestGamePickerConstants.MAX_SELECTIONS;
const jsx = Fragment.jsx;
let result = size.fileFinishedImporting("modules/waterwheels/discover/native/WaterwheelsDiscoverGameAddButton.tsx");

export default function WaterwheelsDiscoverGameAddButton(gameId) {
  let PlusMediumIcon;
  let formatToPlainString;
  let handlePress;
  let tmp7;
  let tmp8;
  let tmp9;
  gameId = gameId.gameId;
  const gameName = gameId.gameName;
  const onAdded = gameId.onAdded;
  let obj = gameId(onAdded[5]);
  let items = [InterestPickerSessionStore];
  const stateFromStoresArray = obj.useStateFromStoresArray(items, () => picks.getPicks());
  let obj2 = gameId(onAdded[5]);
  const items1 = [GameStore];
  const items2 = [gameId];
  const stateFromStores = obj2.useStateFromStores(items1, () => {
    const game = GameStore.getGame(gameId);
    let result = null == game;
    if (!result) {
      const obj = InterestPickerGameAvailability;
      result = obj.isInterestPickerGameAvailable(game);
    }
    return result;
  }, items2);
  const hasItem = stateFromStoresArray.includes(gameId);
  const tmp6 = jsx;
  const IconButton = gameId(onAdded[13]).IconButton;
  if (hasItem) {
    PlusMediumIcon = tmp(tmp2[14]).CheckmarkSmallIcon;
  } else {
    PlusMediumIcon = tmp(tmp2[15]).PlusMediumIcon;
  }
  let obj3 = { size: "sm", variant: "secondary", icon: tmp6(PlusMediumIcon, {}), accessibilityLabel: formatToPlainString(hasItem ? tmp7["4N+QTM"] : tmp7.zNyrm8, { game: gameName }), accessibilityState: { selected: hasItem }, disabled: tmp8, onPress: handlePress, onPressDisabled: tmp9 };
  let intl = tmp(tmp2[7]).intl;
  formatToPlainString = intl.formatToPlainString;
  tmp7 = gameName(onAdded[8]);
  handlePress = function handlePress() {
    picks = InterestPickerSessionStore.getPicks();
    const game = GameStore.getGame(gameId);
    if (null == game) {
      if (!picks.includes(gameId)) {
        if (picks.length >= MAX_SELECTIONS) {
          const intl = intl3.intl;
          const obj2 = { max: tmp6 };
          const formatToPlainStringResult = intl.formatToPlainString(_modDef2712.EKVE9x, obj2);
          const obj3 = HapticUtils;
          const result = obj3.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.NOTIFICATION_WARNING);
          const obj5 = { text: formatToPlainStringResult };
          const obj4 = ToastActionCreatorsDefault;
          obj4.open("INTEREST_GAME_PICKER_LIMIT", obj5);
          const AccessibilityAnnouncer = AccessibilityAnnouncer3.AccessibilityAnnouncer;
          AccessibilityAnnouncer.announce(formatToPlainStringResult);
        } else {
          const items = [];
          items[HermesBuiltin.arraySpread(items, picks, 0)] = gameId;
          const obj6 = InterestPickerActionCreators;
          const result1 = obj6.setInterestPickerPicks(items);
          onAdded();
          const AccessibilityAnnouncer2 = AccessibilityAnnouncer3.AccessibilityAnnouncer;
          const announce = AccessibilityAnnouncer2.announce;
          const intl2 = intl3.intl;
          const obj7 = { game: gameName };
          announce(intl2.formatToPlainString(_modDef2712["4N+QTM"], obj7));
        }
      }
    } else {
      InterestPickerGameAvailability;
    }
  };
  tmp9 = undefined;
  tmp8 = hasItem || stateFromStoresArray.length >= MAX_SELECTIONS || !stateFromStores;
  if (!hasItem) {
    if (stateFromStores) {
      if (stateFromStoresArray.length >= MAX_SELECTIONS) {
        tmp9 = handlePress;
      }
    }
  }
  return tmp6(IconButton, obj3);
};
