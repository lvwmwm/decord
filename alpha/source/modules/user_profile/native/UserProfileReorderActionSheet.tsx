// Module ID: 14734
// Function ID: 14735
// Name: UserProfileReorderActionSheet
// Dependencies: [19, 21, 5154, 575, 1632, 5665, 7610, 14735, 6898, 5672, 1112, 2]
// Exports: default

// Module 14734 (UserProfileReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1112 */;
import Text_Text from "Text/Text" /* 5672 */;
import BottomSheetModal from "BottomSheetModal" /* 6898 */;
import ActionSheet2 from "ActionSheet" /* 7610 */;
import SortableGestureDetector from "SortableGestureDetector" /* 14735 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles from "createStyles" /* 5154 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

let closure_4;
let hasOwnProperty;
let obj2;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let obj = { content: obj2 };
obj2 = { gap: nativeDefault.space.PX_16, paddingTop: nativeDefault.space.PX_8 };
let closure_6 = createStyles.createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileReorderActionSheet.tsx");

export default function UserProfileReorderActionSheet(arg0) {
  let content;
  let dismissAccessibilityLabel;
  let obj2;
  let onDragEnd;
  let renderDragPreview;
  let returnFocusRef;
  ({ children: require, returnFocusRef } = arg0);
  ({ dismissAccessibilityLabel, renderDragPreview, onDragEnd } = arg0);
  dependencyMap = closure_6();
  const bottom = returnFocusRef(1632)().bottom;
  let items = [returnFocusRef];
  const effect = bottom.useEffect(() => {
    let ref;
    return () => {
      const obj = require("react-native");
      const obj2 = { ref, delay: 100 };
      return obj.setAccessibilityFocus(obj2);
    };
  }, items);
  let obj = { scrollable: true, startExpanded: true, dismissAccessibilityLabel, children: closure_4(SortableGestureDetector.SortableGestureDetector, obj2) };
  const ActionSheet = ActionSheet2.ActionSheet;
  obj2 = {
    renderDragPreview,
    onDragEnd,
    children(arg0) {
      let intl;
      let items;
      let items1;
      let onScroll;
      let scrollerRef;
      ({ scrollerRef, onScroll } = arg0);
      const obj = { ref: scrollerRef, onScroll, contentContainerStyle: items, children: items1 };
      items = [content.content, ];
      const obj2 = { paddingBottom: bottom };
      items[1] = obj2;
      const BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
      const obj3 = { variant: "body-sm/medium", color: "text-subtle", children: intl.string(intl2.t["S7X7/T"]) };
      const Text = Text_Text.Text;
      intl = intl2.intl;
      items1 = [React3(Text, obj3), require];
      return hasOwnProperty(BottomSheetScrollView, obj);
    }
  };
  return closure_4(ActionSheet, obj);
};
