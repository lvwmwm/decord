// Module ID: 14730
// Function ID: 14731
// Name: UserProfileWidgetDraggableCard
// Dependencies: [19, 21, 6761, 14731, 1657, 2]

// Module 14730 (UserProfileWidgetDraggableCard)
import Fragment from "Fragment" /* 21 */;
import _modDef1657 from "module_1657" /* 1657 */;
import Card_Card from "Card/Card" /* 6761 */;
import useSortable from "useSortable" /* 14731 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const jsx = Fragment.jsx;
const memoResult = react.memo(function UserProfileWidgetDraggableCardBase(children) {
  return jsx(Card_Card.Card, { radius: 12, draggable: true, children: children.children });
});
const memoResult1 = react.memo(function UserProfileWidgetDraggableCard(arg0) {
  let children;
  let id;
  ({ id, children } = arg0);
  const obj = useSortable;
  const animatedWrapperProps = obj.useSortable(id).animatedWrapperProps;
  const View = _modDef1657.View;
  const merged = Object.assign(animatedWrapperProps);
  return <View><memoResult>{children}</memoResult></View>;
});
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileWidgetDraggableCard.tsx");

export default memoResult1;
export const UserProfileWidgetDraggableCardBase = memoResult;
