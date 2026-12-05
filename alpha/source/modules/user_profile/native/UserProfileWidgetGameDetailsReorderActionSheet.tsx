// Module ID: 14849
// Function ID: 14850
// Name: UserProfileWidgetGameDetailsReorderActionSheet
// Dependencies: [32, 19, 17, 502, 21, 14843, 14850, 1113, 1658, 14863, 14837, 14866, 14867, 14868, 575, 14869, 14870, 504, 14833, 7788, 14874, 2]
// Exports: default

// Module 14849 (UserProfileWidgetGameDetailsReorderActionSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import intl2 from "intl" /* 1113 */;
import WidgetUtils from "WidgetUtils" /* 14837 */;
import useGameCoverLayoutDefault from "useGameCoverLayout" /* 14843 */;
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard" /* 14863 */;
import useReorderAutoScroll from "useReorderAutoScroll" /* 14866 */;
import getSortableReorderIndices from "getSortableReorderIndices" /* 14869 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;
let importDefault, map;

let tmp;
const UserProfileGameDetailsRowDefault = tmp(14850);
function getGameMovedAnnouncement(from, to) {
  const intl = intl2.intl;
  const obj = { from, to };
  return intl.formatToPlainString(intl2.t.ndXhdC, obj);
}
function CustomDragAndDropGameDetailsReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  const currentUserId = widgetType.currentUserId;
  const games = widgetType.games;
  const gameIds = widgetType.gameIds;
  let memo;
  const returnFocusRef = widgetType.returnFocusRef;
  let obj = widgetType(games[8]);
  const animatedRef = obj.useAnimatedRef();
  let items = [games];
  memo = memo.useMemo(() => {
    map = new Map(games.map((gameId) => {
      const items = [gameId.gameId, gameId];
      return items;
    }));
    return map;
  }, items);
  const items1 = [memo, currentUserId];
  const items2 = [gameIds, widgetType];
  const callback = memo.useCallback((arg0, handleGesture) => {
    const value = memo.get(arg0);
    let tmp2 = null;
    if (null != value) {
      const UserProfileWidgetHandleDraggableCard = UserProfileWidgetDraggableCard.UserProfileWidgetHandleDraggableCard;
      tmp2 = <UserProfileWidgetHandleDraggableCard handleGesture={arg1}>{null}</UserProfileWidgetHandleDraggableCard>;
    }
    return tmp2;
  }, items1);
  const callback1 = memo.useCallback((index, clampResult) => {
    const setGameOrderInWidget = WidgetUtils.setGameOrderInWidget;
    WidgetUtils;
    const obj = useReorderAutoScroll;
    return setGameOrderInWidget(widgetType, obj.moveItem(gameIds, index, clampResult));
  }, items2);
  currentUserId(games[12]);
  const intl = widgetType(games[7]).intl;
  ({ ids: gameIds, gap: currentUserId(games[14]).space.PX_16, scrollRef: animatedRef, onMove: callback1, getMovedAnnouncement: getGameMovedAnnouncement, renderItem: callback });
  currentUserId(games[13]);
  return <tmp5 dismissAccessibilityLabel={intl.string(widgetType(games[7]).t.rnh54p)} returnFocusRef={returnFocusRef} scrollRef={animatedRef}>{null}</tmp5>;
}
function ManaDragAndDropGameDetailsReorderActionSheet(widgetType) {
  widgetType = widgetType.widgetType;
  const currentUserId = widgetType.currentUserId;
  const games = widgetType.games;
  const gameIds = widgetType.gameIds;
  let items = [games, currentUserId];
  const returnFocusRef = widgetType.returnFocusRef;
  const items1 = [gameIds, widgetType];
  const callback = react.useCallback((arg0) => {
    let closure_0 = arg0;
    const found = games.find((gameId) => gameId.gameId === closure_0);
    let tmp2 = null;
    if (null != found) {
      const UserProfileWidgetDraggableCardBase = UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase;
      tmp2 = <UserProfileWidgetDraggableCardBase isPreview>{null}</UserProfileWidgetDraggableCardBase>;
    }
    return tmp2;
  }, items);
  const callback1 = react.useCallback((canceled) => {
    const obj = getSortableReorderIndices;
    const sortableReorderIndices = obj.getSortableReorderIndices(gameIds, canceled);
    if (null != sortableReorderIndices) {
      const items = [];
      HermesBuiltin.arraySpread(items, gameIds, 0);
      items.splice(sortableReorderIndices.dropIndex, 0, _slicedToArray(items.splice(sortableReorderIndices.dragIndex, 1), 1)[0]);
      const tmp2Result = WidgetUtils;
      tmp2Result.setGameOrderInWidget(widgetType, items);
    }
  }, items1);
  currentUserId(games[16]);
  const intl = widgetType(games[7]).intl;
  return <tmp3 dismissAccessibilityLabel={intl.string(widgetType(games[7]).t.rnh54p)} returnFocusRef={returnFocusRef} renderDragPreview={callback} onDragEnd={callback1}>{games.map((game) => {
    UserProfileWidgetDraggableCardDefault;
    return <tmp key={arg0.gameId} id={arg0.gameId}>{null}</tmp>;
  })}</tmp3>;
}
const View = react_native.View;
const jsx = Fragment.jsx;
let closure_8 = react.memo(function CompactGameWithDetails(arg0) {
  let game;
  let userId;
  ({ userId, game } = arg0);
  const tmp3 = useGameCoverLayoutDefault();
  let isMeasured = tmp3.isMeasured;
  if (isMeasured) {
    const obj2 = { userId, game, coverWidth: tmp4, compact: true, disableInteraction: true };
    isMeasured = tmp5(UserProfileGameDetailsRowDefault, obj2);
  }
  return <tmp6 ref={tmp3.ref} onLayout={tmp3.onLayout}>{isMeasured}</tmp6>;
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetGameDetailsReorderActionSheet.tsx");

export default function UserProfileWidgetGameDetailsReorderActionSheet(widgetType) {
  let closure_1;
  let id;
  widgetType = widgetType.widgetType;
  importDefault = undefined;
  let games;
  const returnFocusRef = widgetType.returnFocusRef;
  let obj = widgetType(games[17]);
  const items = [AuthenticationStore];
  const currentUserId = obj.useStateFromStores(items, () => id.getId());
  const tmp2 = require("useUserProfileWidgets")(currentUserId);
  importDefault = tmp2;
  const items1 = [tmp2, widgetType];
  games = react.useMemo(() => {
    let uniqueWidgetGames;
    const found = closure_1.find((type) => {
      const obj = widgetType(games[19]);
      const isGameWidgetResult = obj.isGameWidget(type) && type.type === closure_1_0;
      return isGameWidgetResult;
    });
    if (null != found) {
      let obj = WidgetUtils;
      uniqueWidgetGames = obj.getUniqueWidgetGames(found);
    } else {
      uniqueWidgetGames = [];
    }
    return uniqueWidgetGames;
  }, items1);
  const items2 = [games];
  const gameIds = react.useMemo(() => games.map((gameId) => gameId.gameId), items2);
  const obj2 = widgetType(games[20]);
  return jsx(obj2.useIsMobileWidgetManaDragAndDropEnabled("UserProfileWidgetGameDetailsReorderActionSheet") ? ManaDragAndDropGameDetailsReorderActionSheet : CustomDragAndDropGameDetailsReorderActionSheet, { widgetType, returnFocusRef, currentUserId, games, gameIds });
};
