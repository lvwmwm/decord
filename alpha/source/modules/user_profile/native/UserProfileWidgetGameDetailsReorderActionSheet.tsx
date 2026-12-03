// Module ID: 14716
// Function ID: 14717
// Name: UserProfileWidgetGameDetailsReorderActionSheet
// Dependencies: [32, 19, 17, 502, 21, 14710, 14717, 504, 14700, 7752, 14704, 14730, 14733, 14734, 1112, 2]
// Exports: default

// Module 14716 (UserProfileWidgetGameDetailsReorderActionSheet)
import react_native from "react-native" /* 17 */;
import Fragment from "Fragment" /* 21 */;
import WidgetUtils from "WidgetUtils" /* 14704 */;
import useGameCoverLayoutDefault from "useGameCoverLayout" /* 14710 */;
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard" /* 14730 */;
import getSortableReorderIndices from "getSortableReorderIndices" /* 14733 */;
import _slicedToArray from "_slicedToArray" /* 32 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import size from "module_2" /* 2 */;

const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;
let dependencyMap;

let tmp;
const UserProfileGameDetailsRowDefault = tmp(14717);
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
  let closure_2;
  let id;
  widgetType = widgetType.widgetType;
  let memo1;
  const returnFocusRef = widgetType.returnFocusRef;
  let obj = widgetType(504);
  let items = [AuthenticationStore];
  const stateFromStores = obj.useStateFromStores(items, () => id.getId());
  let tmp2 = stateFromStores(14700)(stateFromStores);
  dependencyMap = tmp2;
  const items1 = [tmp2, widgetType];
  const memo = memo1.useMemo(() => {
    let uniqueWidgetGames;
    const found = closure_2.find((type) => {
      const obj = widgetType(closure_2[9]);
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
  const items2 = [memo];
  memo1 = memo1.useMemo(() => memo.map((gameId) => gameId.gameId), items2);
  const items3 = [memo, stateFromStores];
  const items4 = [memo1, widgetType];
  const callback = memo1.useCallback((arg0) => {
    let closure_0 = arg0;
    const found = memo.find((gameId) => gameId.gameId === closure_0);
    let tmp2 = null;
    if (null != found) {
      const UserProfileWidgetDraggableCardBase = UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase;
      tmp2 = <UserProfileWidgetDraggableCardBase>{null}</UserProfileWidgetDraggableCardBase>;
    }
    return tmp2;
  }, items3);
  const callback1 = memo1.useCallback((canceled) => {
    const obj = getSortableReorderIndices;
    const sortableReorderIndices = obj.getSortableReorderIndices(memo1, canceled);
    if (null != sortableReorderIndices) {
      const items = [];
      HermesBuiltin.arraySpread(items, memo1, 0);
      items.splice(sortableReorderIndices.dropIndex, 0, _slicedToArray(items.splice(sortableReorderIndices.dragIndex, 1), 1)[0]);
      const tmp2Result = WidgetUtils;
      tmp2Result.setGameOrderInWidget(widgetType, items);
    }
  }, items4);
  stateFromStores(14734);
  const intl = widgetType(1112).intl;
  return <tmp6 dismissAccessibilityLabel={intl.string(widgetType(1112).t.rnh54p)} returnFocusRef={returnFocusRef} renderDragPreview={callback} onDragEnd={callback1}>{memo.map((game) => {
    UserProfileWidgetDraggableCardDefault;
    return <tmp key={arg0.gameId} id={arg0.gameId}>{null}</tmp>;
  })}</tmp6>;
};
