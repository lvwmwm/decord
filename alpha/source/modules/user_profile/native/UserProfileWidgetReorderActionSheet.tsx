// Module ID: 16618
// Function ID: 16619
// Name: UserProfileWidgetReorderActionSheet
// Dependencies: [19, 17, 502, 7850, 21, 5242, 575, 14979, 15021, 14992, 15024, 14994, 14985, 7720, 7672, 15084, 15032, 15092, 15071, 15029, 7849, 1113, 1659, 15005, 15009, 16619, 15010, 15097, 15011, 15012, 504, 15096, 15017, 2]
// Exports: default

// Module 16618 (UserProfileWidgetReorderActionSheet)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import UserProfileCardTitleDefault from "UserProfileCardTitle" /* 7720 */;
import UserProfileGameWidgetTypes from "UserProfileGameWidgetTypes" /* 7849 */;
import UserProfileWidgetConstants from "UserProfileWidgetConstants" /* 7850 */;
import WidgetUtils from "WidgetUtils" /* 14979 */;
import useGameCoverLayoutDefault from "useGameCoverLayout" /* 14985 */;
import UserProfileWidgetGameCoverDefault from "UserProfileWidgetGameCover" /* 14994 */;
import UserProfileWidgetDraggableCard from "UserProfileWidgetDraggableCard" /* 15005 */;
import getSortableReorderIndices from "getSortableReorderIndices" /* 15011 */;
import _mod15032 from "module_15032" /* 15032 */;
import useApplicationWidgetLayoutRendererPropsDefault from "useApplicationWidgetLayoutRendererProps" /* 15084 */;
import UserProfileApplicationWidgetIconDefault from "UserProfileApplicationWidgetIcon" /* 15092 */;
import react from "react" /* 19 */;
import AuthenticationStore from "AuthenticationStore" /* 502 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

const UserProfileWidgetDraggableCardDefault = UserProfileWidgetDraggableCard;
let map;

let metroImportAll;
let metroImportDefault;
let obj2;
let tmp;
const BoardWidgetUtils = tmp(15097);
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
    tmp7 = closure_7(widget(15021), obj2);
  } else {
    tmp7 = null;
    if (isMeasured) {
      let tmp2Result;
      if (widgetShowsGameDetails(widget.type)) {
        const obj3 = { userId, game: memo[0], coverWidth, compact: true, disableInteraction: true };
        tmp2Result = tmp2(tmp3(14992), obj3);
      } else {
        let obj = {
          games: memo.slice(0, columns),
          columns,
          coverWidth,
          renderCover(game) {
                  const obj = { userId, game, disableInteraction: true };
                  return metroImportDefault(UserProfileWidgetGameCoverDefault, obj);
                },
          disableInteraction: true
        };
        const tmp3Result = widget(15024);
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
  let obj = locale(7672);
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
    const tmp12 = surfaceConfigs[locale(undefined, 15071).ApplicationWidgetConfigSurface.WIDGET_TOP];
    let layout;
    const renderTopLayout = locale(15029).renderTopLayout;
    locale(15029);
    if (tmp12 != null) {
      layout = tmp12.layout;
    }
    const obj4 = { layoutName: layout, header: tmp11, topConfig: tmp12, resolveFieldValue: tmpResult2.bindResolveFieldValue(resolutionContext), numberFormat: tmp6, compact: true, disableInteraction: true };
    tmpResult2 = locale(15032);
    let renderTopLayoutResult = renderTopLayout(obj4);
    if (renderTopLayoutResult == null) {
      renderTopLayoutResult = tmp11;
    }
    return renderTopLayoutResult;
  }
}
function getWidgetMovedAnnouncement(from, to) {
  const intl = intl2.intl;
  const obj = { from, to };
  return intl.formatToPlainString(intl2.t["FkWR/p"], obj);
}
function CustomDragAndDropWidgetReorderActionSheet(currentUserId) {
  let intl;
  let items2;
  let returnFocusRef;
  let widgetKeys;
  currentUserId = currentUserId.currentUserId;
  const widgets = currentUserId.widgets;
  let memo;
  ({ widgetKeys, returnFocusRef } = currentUserId);
  let obj = currentUserId(memo[22]);
  const animatedRef = obj.useAnimatedRef();
  let items = [widgets];
  memo = react.useMemo(() => {
    map = new Map(widgets.map((getUniqueKey) => {
      const items = [getUniqueKey.getUniqueKey(), getUniqueKey];
      return items;
    }));
    return map;
  }, items);
  const items1 = [memo, currentUserId];
  const callback = react.useCallback((arg0, handleGesture) => {
    let obj2;
    const value = memo.get(arg0);
    let tmp2 = null;
    if (null != value) {
      const obj = { handleGesture, children: metroImportDefault(closure_13, obj2) };
      obj2 = { userId: currentUserId, widget: value };
      const UserProfileWidgetHandleDraggableCard = UserProfileWidgetDraggableCard.UserProfileWidgetHandleDraggableCard;
      tmp2 = metroImportDefault(UserProfileWidgetHandleDraggableCard, obj);
    }
    return tmp2;
  }, items1);
  let obj2 = { dismissAccessibilityLabel: intl.string(currentUserId(memo[21]).t["+uBSeT"]), returnFocusRef, scrollRef: animatedRef, children: items2 };
  const tmp4 = widgets(memo[24]);
  intl = currentUserId(memo[21]).intl;
  const obj3 = { userId: currentUserId, variant: currentUserId(memo[25]).ClipsWidgetNoticeVariant.REORDER };
  const tmp5 = widgets(memo[25]);
  items2 = [closure_7(tmp5, obj3), ];
  const obj4 = { ids: widgetKeys, gap: widgets(memo[6]).space.PX_16, scrollRef: animatedRef, onMove: currentUserId(memo[27]).reorderBoardWidgets, getMovedAnnouncement: getWidgetMovedAnnouncement, renderItem: callback };
  const tmp6 = widgets(memo[26]);
  items2[1] = closure_7(tmp6, obj4);
  return closure_8(tmp4, obj2);
}
function ManaDragAndDropWidgetReorderActionSheet(currentUserId) {
  let intl;
  let items2;
  currentUserId = currentUserId.currentUserId;
  const widgets = currentUserId.widgets;
  const widgetKeys = currentUserId.widgetKeys;
  const items = [widgets, currentUserId];
  const returnFocusRef = currentUserId.returnFocusRef;
  const items1 = [widgetKeys];
  const callback = react.useCallback((arg0) => {
    let obj2;
    let closure_0 = arg0;
    const found = widgets.find((getUniqueKey) => getUniqueKey.getUniqueKey() === closure_0);
    let tmp2 = null;
    if (null != found) {
      const obj = { isPreview: true, children: metroImportDefault(closure_13, obj2) };
      obj2 = { userId: currentUserId, widget: found };
      const UserProfileWidgetDraggableCardBase = UserProfileWidgetDraggableCard.UserProfileWidgetDraggableCardBase;
      tmp2 = metroImportDefault(UserProfileWidgetDraggableCardBase, obj);
    }
    return tmp2;
  }, items);
  const callback1 = react.useCallback((canceled) => {
    const obj = getSortableReorderIndices;
    const sortableReorderIndices = obj.getSortableReorderIndices(widgetKeys, canceled);
    if (null != sortableReorderIndices) {
      const tmpResult = BoardWidgetUtils;
      tmpResult.reorderBoardWidgets(sortableReorderIndices.dragIndex, sortableReorderIndices.dropIndex);
    }
  }, items1);
  let obj = { dismissAccessibilityLabel: intl.string(currentUserId(widgetKeys[21]).t["+uBSeT"]), returnFocusRef, renderDragPreview: callback, onDragEnd: callback1, children: items2 };
  const tmp3 = widgets(widgetKeys[29]);
  intl = currentUserId(widgetKeys[21]).intl;
  let obj2 = { userId: currentUserId, variant: currentUserId(widgetKeys[25]).ClipsWidgetNoticeVariant.REORDER };
  const tmp4 = widgets(widgetKeys[25]);
  items2 = [
    closure_7(tmp4, obj2),
    widgets.map((getUniqueKey) => {
      let obj2;
      let obj3;
      const obj = { id: getUniqueKey.getUniqueKey(), accessibilityLabel: obj2.getWidgetTitle(getUniqueKey), children: metroImportDefault(closure_13, obj3) };
      const tmp = UserProfileWidgetDraggableCardDefault;
      obj2 = WidgetUtils;
      obj3 = { userId: currentUserId, widget: getUniqueKey };
      return metroImportDefault(tmp, obj, getUniqueKey.getUniqueKey());
    })
  ];
  return closure_8(tmp3, obj);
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
  let widgets;
  returnFocusRef = returnFocusRef.returnFocusRef;
  const items = [AuthenticationStore];
  const obj = widgets(504);
  const currentUserId = obj.useStateFromStores(items, () => id.getId());
  const obj2 = widgets(15096);
  widgets = obj2.useBoardWidgets(currentUserId);
  const items1 = [widgets];
  const widgetKeys = react.useMemo(() => widgets.map((getUniqueKey) => getUniqueKey.getUniqueKey()), items1);
  const obj3 = widgets(15017);
  return closure_7(obj3.useIsMobileWidgetManaDragAndDropEnabled("UserProfileWidgetReorderActionSheet") ? ManaDragAndDropWidgetReorderActionSheet : CustomDragAndDropWidgetReorderActionSheet, { currentUserId, widgets, widgetKeys, returnFocusRef });
};
