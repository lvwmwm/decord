// Module ID: 14799
// Function ID: 14800
// Name: UserProfileWidgetDraggableCard
// Dependencies: [19, 17, 21, 5218, 575, 6828, 6993, 6830, 14800, 1658, 2]

// Module 14799 (UserProfileWidgetDraggableCard)
import react_native from "react-native" /* 17 */;
import nativeDefault from "native" /* 575 */;
import _modDef1658 from "module_1658" /* 1658 */;
import Card_Card from "Card/Card" /* 6828 */;
import DragHandle from "DragHandle" /* 6830 */;
import LegacyBaseButton from "LegacyBaseButton" /* 6993 */;
import useSortable from "useSortable" /* 14800 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5218 */;
import size from "module_2" /* 2 */;

let closure_4;
let hasOwnProperty;
let obj2;
let View = react_native.View;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { handleCard: { flexDirection: "row", alignItems: "stretch", overflow: "hidden" }, dragHandleWrapper: { flexDirection: "row", alignItems: "stretch", flexGrow: 0, flexShrink: 1 }, dragHandle: { minWidth: 40, height: "100%" }, handleCardContent: obj2 };
obj2 = { flexGrow: 0, flexShrink: 1, flexBasis: "100%", padding: nativeDefault.space.PX_16, paddingStart: nativeDefault.space.PX_4 };
let closure_6 = createStyles.createStyles(obj);
const memoResult = react.memo(function UserProfileWidgetDraggableCardBase(children) {
  return React3(Card_Card.Card, { radius: 12, draggable: true, children: children.children });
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
const memoResult2 = react.memo(function UserProfileWidgetDraggableCard(arg0) {
  let children;
  let id;
  ({ id, children } = arg0);
  const obj = useSortable;
  const obj2 = { children: React3(metroImportDefault, { children }) };
  const animatedWrapperProps = obj.useSortable(id).animatedWrapperProps;
  View = _modDef1658.View;
  const merged = Object.assign(animatedWrapperProps);
  return React3(View, obj2);
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetDraggableCard.tsx");

export default memoResult2;
export const UserProfileWidgetDraggableCardBase = memoResult;
export const UserProfileWidgetHandleDraggableCard = memoResult1;
