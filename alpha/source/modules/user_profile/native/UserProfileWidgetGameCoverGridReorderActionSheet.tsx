// Module ID: 14875
// Function ID: 14876
// Name: UserProfileWidgetGameCoverGridReorderActionSheet
// Dependencies: [19, 17, 502, 21, 5186, 575, 14851, 14853, 6966, 6803, 504, 14833, 7788, 14837, 14843, 1658, 14867, 1113, 14876, 14825, 2]
// Exports: default

// Module 14875 (UserProfileWidgetGameCoverGridReorderActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import DragHandle from "DragHandle" /* 6803 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6966 */;
import useUserProfileWidgetsDefault from "useUserProfileWidgets" /* 14833 */;
import WidgetUtils from "WidgetUtils" /* 14837 */;
import useGameCoverLayoutDefault from "useGameCoverLayout" /* 14843 */;
import useGameNameAndCoverImageDefault from "useGameNameAndCoverImage" /* 14851 */;
import GameCoverImageDefault from "GameCoverImage" /* 14853 */;
import UserProfileCustomDragReorderActionSheetDefault from "UserProfileCustomDragReorderActionSheet" /* 14867 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

let importDefault;

let metroImportAll;
let metroImportDefault;
let metroRequire;
let obj2;
let tmp4;
const UserProfileWidgetGameReorderGridDefault = tmp4(14876);
const View = react_native.View;
({ jsx: metroRequire, Fragment: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { dragHandle: obj2 };
obj2 = { position: "absolute", top: nativeDefault.space.PX_8, start: 0 };
let closure_9 = createStyles.createStyles(obj);
let closure_10 = react.memo(function ReorderableGameCover(arg0) {
  let gameId;
  let handleGesture;
  let items;
  let obj4;
  ({ gameId, handleGesture } = arg0);
  const obj = { children: items };
  const obj2 = { accessible: false };
  const tmp = closure_9();
  const tmp2 = useGameNameAndCoverImageDefault(gameId);
  const tmp3 = GameCoverImageDefault;
  const merged = Object.assign(tmp2);
  items = [metroRequire(tmp3, obj2), ];
  const obj3 = { gesture: handleGesture, children: metroRequire(View, obj4) };
  obj4 = { style: tmp.dragHandle, children: metroRequire(DragHandle.DragHandle, { variant: "overlay", size: "sm", borderRadius: { topStart: 0, bottomStart: 0 } }) };
  const GestureDetector = LegacyBaseButton.GestureDetector;
  items[1] = metroRequire(GestureDetector, obj3);
  return metroImportAll(metroImportDefault, obj);
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetGameCoverGridReorderActionSheet.tsx");

export default function UserProfileWidgetGameCoverGridReorderActionSheet(widgetType) {
  let closure_1;
  let columns;
  let coverWidth;
  let id;
  let intl;
  let isMeasured;
  let obj4;
  let onLayout;
  let ref;
  let tmp13;
  widgetType = widgetType.widgetType;
  importDefault = undefined;
  const returnFocusRef = widgetType.returnFocusRef;
  let obj = widgetType(504);
  const items = [AuthenticationStore];
  const stateFromStores = obj.useStateFromStores(items, () => id.getId());
  const tmp5 = useUserProfileWidgetsDefault(stateFromStores);
  importDefault = tmp5;
  const items1 = [tmp5, widgetType];
  const memo = react.useMemo(() => {
    let mapped;
    const found = closure_1.find((type) => {
      const obj = widgetType(dependencyMap[12]);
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
  ({ isMeasured, coverWidth, ref, onLayout, columns } = useGameCoverLayoutDefault());
  useGameCoverLayoutDefault();
  const obj2 = widgetType(1658);
  const animatedRef = obj2.useAnimatedRef();
  const items2 = [widgetType];
  const callback = react.useCallback((items) => {
    const obj = WidgetUtils;
    return obj.setGameOrderInWidget(widgetType, items);
  }, items2);
  const callback1 = react.useCallback((gameId, handleGesture) => {
    const obj = { gameId, handleGesture };
    return closure_1_6(closure_1_10, obj);
  }, []);
  const obj3 = { dismissAccessibilityLabel: intl.string(widgetType(1113).t.rnh54p), returnFocusRef, scrollRef: animatedRef, children: closure_6(tmp13, obj4) };
  const tmp12 = UserProfileCustomDragReorderActionSheetDefault;
  intl = widgetType(1113).intl;
  obj4 = { ref, onLayout, children: isMeasured };
  tmp13 = View;
  if (isMeasured) {
    const obj5 = { gameIds: memo, columns, itemWidth: coverWidth, itemHeight: coverWidth / widgetType(14825).GAME_COVER_ASPECT_RATIO, gap: widgetType(14825).GAME_COVER_GRID_GAP, scrollRef: animatedRef, onCommitOrder: callback, renderGame: callback1 };
    const tmp4Result = UserProfileWidgetGameReorderGridDefault;
    isMeasured = tmp11(tmp4Result, obj5);
  }
  return closure_6(tmp12, obj3);
};
