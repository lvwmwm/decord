// Module ID: 15443
// Function ID: 15444
// Name: UserProfileWidgetGameCoverGridReorderActionSheet
// Dependencies: [19, 17, 2149, 502, 21, 5398, 575, 15416, 15418, 7189, 7026, 504, 15402, 8029, 11032, 1114, 15408, 1662, 15432, 15444, 15396, 2]
// Exports: default

// Module 15443 (UserProfileWidgetGameCoverGridReorderActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl3 from "intl" /* 1114 */;
import DragHandle from "DragHandle" /* 7026 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7189 */;
import WidgetUtils from "WidgetUtils" /* 11032 */;
import useGameNameAndCoverImageDefault from "useGameNameAndCoverImage" /* 15416 */;
import GameCoverImageDefault from "GameCoverImage" /* 15418 */;
import react from "react" /* 19 */;
import GameStore from "GameStore" /* 2149 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5398 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let importDefault;

let c9;
let metroImportAll;
let metroImportDefault;
let obj2;
const View = react_native.View;
({ jsx: metroImportDefault, Fragment: metroImportAll, jsxs: c9 } = Fragment);
let obj = { dragHandle: obj2 };
obj2 = { position: "absolute", top: nativeDefault.space.PX_8, start: 0 };
let closure_10 = createStyles.createStyles(obj);
let closure_11 = react.memo(function ReorderableGameCover(arg0) {
  let gameId;
  let handleGesture;
  let items;
  let obj4;
  ({ gameId, handleGesture } = arg0);
  const obj = { children: items };
  const obj2 = { accessible: false };
  const tmp = closure_10();
  const tmp2 = useGameNameAndCoverImageDefault(gameId);
  const tmp3 = GameCoverImageDefault;
  const merged = Object.assign(tmp2);
  items = [metroImportDefault(tmp3, obj2), ];
  const obj3 = { gesture: handleGesture, children: metroImportDefault(View, obj4) };
  obj4 = { style: tmp.dragHandle, children: metroImportDefault(DragHandle.DragHandle, { variant: "overlay", size: "sm", borderRadius: { topStart: 0, bottomStart: 0 } }) };
  const GestureDetector = LegacyBaseButton.GestureDetector;
  items[1] = metroImportDefault(GestureDetector, obj3);
  return React4(metroImportAll, obj);
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetGameCoverGridReorderActionSheet.tsx");

export default function UserProfileWidgetGameCoverGridReorderActionSheet(widgetType) {
  let closure_1;
  let columns;
  let coverWidth;
  let id;
  let intl;
  let isMeasured;
  let obj5;
  let onLayout;
  let ref;
  let tmp16;
  widgetType = widgetType.widgetType;
  importDefault = undefined;
  let memo;
  let stateFromStoresArray;
  const tmp2 = memo;
  const returnFocusRef = widgetType.returnFocusRef;
  let obj = widgetType(memo[11]);
  const items = [AuthenticationStore];
  const stateFromStores = obj.useStateFromStores(items, () => id.getId());
  const tmp5 = require("useUserProfileWidgets")(stateFromStores);
  const tmp4 = importDefault;
  importDefault = tmp5;
  const items1 = [tmp5, widgetType];
  memo = stateFromStoresArray.useMemo(() => {
    let mapped;
    const found = closure_1.find((type) => {
      const obj = widgetType(memo[13]);
      const isGameWidgetResult = obj.isGameWidget(type) && type.type === closure_1_0;
      return isGameWidgetResult;
    });
    if (null != found) {
      let obj = WidgetUtils;
      const uniqueWidgetGames = obj.getUniqueWidgetGames(found);
      mapped = uniqueWidgetGames.map((gameId) => gameId.gameId);
    } else {
      mapped = [];
    }
    return mapped;
  }, items1);
  const items2 = [GameStore];
  const obj2 = widgetType(memo[11]);
  stateFromStoresArray = obj2.useStateFromStoresArray(items2, () => {
    let fetching;
    return memo.map((item) => {
      let stringResult;
      const obj = fetching;
      if (fetching.isFetching(item)) {
        const intl2 = widgetType(memo[15]).intl;
        stringResult = intl2.string(widgetType(memo[15]).t.ZTNur7);
      } else {
        const game = obj.getGame(item);
        stringResult = undefined;
        if (game != null) {
          stringResult = game.name;
        }
        if (stringResult == null) {
          const intl = widgetType(memo[15]).intl;
          stringResult = intl.string(widgetType(memo[15]).t.GIWFlF);
        }
      }
      return stringResult;
    });
  });
  ({ isMeasured, coverWidth, ref, onLayout, columns } = require("useGameCoverLayout")());
  require("useGameCoverLayout")();
  const obj3 = widgetType(memo[17]);
  const animatedRef = obj3.useAnimatedRef();
  const items3 = [widgetType];
  const items4 = [memo, stateFromStoresArray];
  const callback = stateFromStoresArray.useCallback((items) => {
    const obj = WidgetUtils;
    return obj.setGameOrderInWidget(widgetType, items);
  }, items3);
  const callback1 = stateFromStoresArray.useCallback((arg0) => {
    let stringResult = stateFromStoresArray[memo.indexOf(memo, arg0)];
    if (stringResult == null) {
      const intl = intl3.intl;
      stringResult = intl.string(intl3.t.GIWFlF);
    }
    return stringResult;
  }, items4);
  const callback2 = stateFromStoresArray.useCallback((from, to) => {
    const intl = widgetType(memo[15]).intl;
    const obj = { from, to };
    return intl.formatToPlainString(widgetType(memo[15]).t.ndXhdC, obj);
  }, []);
  const callback3 = stateFromStoresArray.useCallback((gameId, handleGesture) => {
    const obj = { gameId, handleGesture };
    return closure_1_7(closure_1_11, obj);
  }, []);
  const obj4 = { dismissAccessibilityLabel: intl.string(widgetType(memo[15]).t.rnh54p), returnFocusRef, scrollRef: animatedRef, children: closure_7(tmp16, obj5) };
  const tmp15 = require("UserProfileCustomDragReorderActionSheet");
  intl = widgetType(memo[15]).intl;
  obj5 = { ref, onLayout, children: isMeasured };
  tmp16 = View;
  if (isMeasured) {
    const obj6 = { ids: memo, columns, itemWidth: coverWidth, itemHeight: coverWidth / widgetType(tmp2[20]).GAME_COVER_ASPECT_RATIO, gap: widgetType(tmp2[20]).GAME_COVER_GRID_GAP, scrollRef: animatedRef, getItemAccessibilityLabel: callback1, getMovedAnnouncement: callback2, onCommitOrder: callback, renderItem: callback3 };
    const tmp4Result = tmp4(tmp2[19]);
    isMeasured = tmp14(tmp4Result, obj6);
  }
  return closure_7(tmp15, obj4);
};
