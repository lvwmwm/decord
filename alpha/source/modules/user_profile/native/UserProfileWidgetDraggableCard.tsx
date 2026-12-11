// Module ID: 15005
// Function ID: 15006
// Name: UserProfileWidgetDraggableCard
// Dependencies: [19, 17, 21, 5242, 575, 6858, 7023, 6860, 15006, 1659, 2]

// Module 15005 (UserProfileWidgetDraggableCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef1659 from "module_1659" /* 1659 */;
import Card_Card from "Card/Card" /* 6858 */;
import DragHandle from "DragHandle" /* 6860 */;
import LegacyBaseButton from "LegacyBaseButton" /* 7023 */;
import useSortable from "useSortable" /* 15006 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5242 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { handleCard: { flexDirection: "row", alignItems: "stretch", overflow: "hidden" }, dragHandleWrapper: { flexDirection: "row", alignItems: "stretch", flexGrow: 0, flexShrink: 1 }, dragHandle: { minWidth: 40, height: "100%" }, handleCardContent: obj2 };
obj2 = { flexGrow: 0, flexShrink: 1, flexBasis: "100%", padding: nativeDefault.space.PX_16, paddingStart: nativeDefault.space.PX_4 };
let closure_6 = createStyles.createStyles(obj);
const memoResult = react.memo(function UserProfileWidgetDraggableCardBase(isPreview) {
  let accessibilityActions;
  let accessibilityHint;
  let disabled;
  let obj2;
  let onAccessibilityAction;
  let onLayout;
  let str;
  let str2;
  let flag = isPreview.isPreview;
  const children = isPreview.children;
  if (flag === undefined) {
    flag = false;
  }
  ({ onLayout, disabled, accessibilityHint, accessibilityActions, onAccessibilityAction } = isPreview);
  const obj = { onLayout, disabled, accessibilityHint, accessibilityActions, onAccessibilityAction, draggable: true, radius: 12, variant: str, shadow: str2, style: obj2, children };
  str = "primary";
  const Card = Card_Card.Card;
  const tmp = React3;
  if (flag) {
    str = "surface-highest";
  }
  str2 = undefined;
  if (flag) {
    str2 = "high";
  }
  obj2 = undefined;
  if (flag) {
    obj2 = { minHeight: 170 };
  }
  return tmp(Card, obj);
});
const metroImportDefault = memoResult;
const memoResult1 = react.memo(function UserProfileWidgetHandleDraggableCard(arg0) {
  let children;
  let handleGesture;
  let items;
  let obj3;
  let obj4;
  ({ handleGesture, children } = arg0);
  const tmp = closure_6();
  const obj = { radius: 12, padding: "none", style: tmp.handleCard, children: items };
  const Card = Card_Card.Card;
  const obj2 = { gesture: handleGesture, children: React3(View, obj3) };
  obj3 = { style: tmp.dragHandleWrapper, children: React3(DragHandle.DragHandle, obj4) };
  const GestureDetector = LegacyBaseButton.GestureDetector;
  obj4 = { stretch: true, borderRadius: 0, style: tmp.dragHandle };
  items = [React3(GestureDetector, obj2), ];
  const obj5 = { style: tmp.handleCardContent, children };
  items[1] = React3(View, obj5);
  return hasOwnProperty(Card, obj);
});
const memoResult2 = react.memo(function UserProfileWidgetDraggableCard(isPreview) {
  let children;
  let id;
  let obj3;
  let flag = isPreview.isPreview;
  ({ id, children } = isPreview);
  if (flag === undefined) {
    flag = false;
  }
  const accessibilityLabel = isPreview.accessibilityLabel;
  const obj = useSortable;
  const sortable = obj.useSortable(id, accessibilityLabel);
  const itemProps = sortable.itemProps;
  const animatedWrapperProps = sortable.animatedWrapperProps;
  const obj2 = { children: React3(metroImportDefault, obj3) };
  View = _modDef1659.View;
  const merged = Object.assign(animatedWrapperProps);
  obj3 = { isPreview: flag, children };
  const merged1 = Object.assign(itemProps);
  return React3(View, obj2);
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetDraggableCard.tsx");

export default memoResult2;
export const UserProfileWidgetDraggableCardBase = memoResult;
export const UserProfileWidgetHandleDraggableCard = memoResult1;
