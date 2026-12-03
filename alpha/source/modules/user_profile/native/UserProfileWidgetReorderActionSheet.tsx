// Module ID: 16398
// Function ID: 16399
// Name: UserProfileWidgetReorderActionSheet
// Dependencies: [19, 17, 502, 7753, 21, 5154, 575, 14704, 14742, 14717, 14745, 14719, 14710, 7622, 7575, 14805, 14753, 14815, 14792, 14750, 7752, 504, 14819, 14730, 14733, 14820, 14734, 1112, 2]
// Exports: default

// Module 16398 (UserProfileWidgetReorderActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import UserProfileCardTitleDefault from "UserProfileCardTitle" /* 7622 */;
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 7752 */;
import UserProfileWidgetConstants from "UserProfileWidgetConstants" /* 7753 */;
import WidgetUtils from "WidgetUtils" /* 14704 */;
import useGameCoverLayoutDefault from "useGameCoverLayout" /* 14710 */;
import UserProfileWidgetGameCoverDefault from "UserProfileWidgetGameCover" /* 14719 */;
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard" /* 14730 */;
import getSortableReorderIndices from "getSortableReorderIndices" /* 14733 */;
import _mod14753 from "module_14753" /* 14753 */;
import useApplicationWidgetLayoutRendererPropsDefault from "useApplicationWidgetLayoutRendererProps" /* 14805 */;
import UserProfileApplicationWidgetIconDefault from "UserProfileApplicationWidgetIcon" /* 14815 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;

let metroImportAll;
let metroImportDefault;
let obj2;
let tmp;
const BoardWidgetUtils = tmp(14820);
function CompactGameWidgetContent(userId) {
  let columns;
  let coverWidth;
  let tmp7;
  userId = userId.userId;
  const widget = userId.widget;
  ({ columns, coverWidth } = userId);
  const items = [widget];
  const isMeasured = userId.isMeasured;
  const memo = react.useMemo(() => {
    const obj = WidgetUtils;
    return obj.getUniqueWidgetGames(widget);
  }, items);
  if (0 === memo.length) {
    const obj2 = { widgetType: widget.type };
    tmp7 = closure_7(widget(coverWidth[8]), obj2);
  } else {
    tmp7 = null;
    if (isMeasured) {
      let tmp2Result;
      if (widgetShowsGameDetails(widget.type)) {
        const obj3 = { userId, game: memo[0], coverWidth, compact: true, disableInteraction: true };
        tmp2Result = tmp2(tmp3(tmp4[9]), obj3);
      } else {
        let obj = {
          games: memo.slice(0, columns),
          columns,
          renderCover(game) {
                  const obj = { userId, game, coverWidth, disableInteraction: true };
                  return metroImportDefault(UserProfileWidgetGameCoverDefault, obj, game.gameId);
                },
          disableInteraction: true
        };
        const tmp3Result = widget(coverWidth[10]);
        tmp2Result = tmp2(tmp3Result, obj);
      }
      tmp7 = tmp2Result;
    }
  }
  return tmp7;
}
function CompactGameWidget(widget) {
  let columns;
  let coverWidth;
  let isMeasured;
  let items;
  let obj3;
  widget = widget.widget;
  const userId = widget.userId;
  const tmp = closure_9();
  const tmp2 = useGameCoverLayoutDefault();
  const obj = { ref: tmp2.ref, onLayout: tmp2.onLayout, style: tmp.gameWidget, children: items };
  ({ isMeasured, columns, coverWidth } = tmp2);
  const obj2 = { title: obj3.getWidgetTitle(widget) };
  const tmp3 = UserProfileCardTitleDefault;
  obj3 = WidgetUtils;
  items = [metroImportDefault(tmp3, obj2), metroImportDefault(CompactGameWidgetContent, { userId, widget, isMeasured, columns, coverWidth })];
  return metroImportAll(View, obj);
}
function CompactApplicationWidget(widget) {
  let obj3;
  let resolutionContext;
  let surfaceConfigs;
  let tmpResult2;
  widget = widget.widget;
  let locale;
  const userId = widget.userId;
  let obj = locale(7575);
  const getOrFetchApplication = obj.useGetOrFetchApplication(widget.applicationId);
  const tmp5 = useApplicationWidgetLayoutRendererPropsDefault(userId, widget.applicationId);
  locale = tmp5.locale;
  [][0] = locale;
  ({ surfaceConfigs, resolutionContext } = tmp5);
  if (null == getOrFetchApplication) {
    return null;
  } else {
    const obj2 = { title: getOrFetchApplication.name, leadingIcon: closure_7(UserProfileApplicationWidgetIconDefault, obj3) };
    obj3 = { application: getOrFetchApplication };
    const tmp4Result = UserProfileCardTitleDefault;
    const tmp11 = closure_7(tmp4Result, obj2);
    const tmp12 = surfaceConfigs[locale(undefined, 14792).ApplicationWidgetConfigSurface.WIDGET_TOP];
    let layout;
    const renderTopLayout = locale(14750).renderTopLayout;
    locale(14750);
    if (tmp12 != null) {
      layout = tmp12.layout;
    }
    const obj4 = { layoutName: layout, header: tmp11, topConfig: tmp12, resolveFieldValue: tmpResult2.bindResolveFieldValue(resolutionContext), numberFormat: tmp6, compact: true, disableInteraction: true };
    tmpResult2 = locale(14753);
    let renderTopLayoutResult = renderTopLayout(obj4);
    if (renderTopLayoutResult == null) {
      renderTopLayoutResult = tmp11;
    }
    return renderTopLayoutResult;
  }
}
const View = react_native.View;
const widgetShowsGameDetails = UserProfileWidgetConstants.widgetShowsGameDetails;
({ jsx: metroImportDefault, jsxs: metroImportAll } = Fragment);
let obj = { gameWidget: obj2 };
obj2 = { gap: nativeDefault.space.PX_12 };
let closure_9 = createStyles.createStyles(obj);
let closure_13 = react.memo(function CompactWidgetRenderer(arg0) {
  let tmpResult;
  let userId;
  let widget;
  ({ userId, widget } = arg0);
  const obj = UserProfileGameWidgetTypes;
  if (obj.isGameWidget(widget)) {
    const obj2 = { userId, widget };
    tmpResult = tmp(CompactGameWidget, obj2);
  } else {
    const obj3 = { userId, widget };
    tmpResult = tmp(CompactApplicationWidget, obj3);
  }
  return tmpResult;
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetReorderActionSheet.tsx");

export default function UserProfileWidgetReorderActionSheet(returnFocusRef) {
  let id;
  let intl;
  let stateFromStores;
  let memo;
  returnFocusRef = returnFocusRef.returnFocusRef;
  let obj = stateFromStores(memo[21]);
  const items = [AuthenticationStore];
  stateFromStores = obj.useStateFromStores(items, () => id.getId());
  let obj2 = stateFromStores(memo[22]);
  const boardWidgets = obj2.useBoardWidgets(stateFromStores);
  const items1 = [boardWidgets];
  memo = react.useMemo(() => boardWidgets.map((getUniqueKey) => getUniqueKey.getUniqueKey()), items1);
  const items2 = [boardWidgets, stateFromStores];
  const items3 = [memo];
  const callback = react.useCallback((arg0) => {
    let obj2;
    let closure_0 = arg0;
    const found = boardWidgets.find((getUniqueKey) => getUniqueKey.getUniqueKey() === closure_0);
    let tmp2 = null;
    if (null != found) {
      const obj = { children: metroImportDefault(closure_13, obj2) };
      obj2 = { userId: stateFromStores, widget: found };
      const UserProfileWidgetDraggableCardBase = UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase;
      tmp2 = metroImportDefault(UserProfileWidgetDraggableCardBase, obj);
    }
    return tmp2;
  }, items2);
  const callback1 = react.useCallback((canceled) => {
    const obj = getSortableReorderIndices;
    const sortableReorderIndices = obj.getSortableReorderIndices(memo, canceled);
    if (null != sortableReorderIndices) {
      const tmpResult = BoardWidgetUtils;
      tmpResult.reorderBoardWidgets(sortableReorderIndices.dragIndex, sortableReorderIndices.dropIndex);
    }
  }, items3);
  const obj3 = {
    dismissAccessibilityLabel: intl.string(stateFromStores(memo[27]).t["+uBSeT"]),
    returnFocusRef,
    renderDragPreview: callback,
    onDragEnd: callback1,
    children: boardWidgets.map((getUniqueKey) => {
      let obj2;
      const obj = { id: getUniqueKey.getUniqueKey(), children: metroImportDefault(closure_13, obj2) };
      obj2 = { userId: stateFromStores, widget: getUniqueKey };
      const tmp = UserProfileWidgetDraggableCardDefault;
      return metroImportDefault(tmp, obj, getUniqueKey.getUniqueKey());
    })
  };
  const tmp5 = boardWidgets(memo[26]);
  intl = stateFromStores(memo[27]).intl;
  return closure_7(tmp5, obj3);
};
