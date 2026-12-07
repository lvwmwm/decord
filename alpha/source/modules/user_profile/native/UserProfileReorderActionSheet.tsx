// Module ID: 14914
// Function ID: 14915
// Name: UserProfileReorderActionSheet
// Dependencies: [19, 21, 5186, 575, 1633, 5701, 7651, 14915, 6939, 5708, 1113, 2]
// Exports: default

// Module 14914 (UserProfileReorderActionSheet)
import nativeDefault from "native" /* 575 */;
import intl2 from "intl" /* 1113 */;
import Text_Text from "Text/Text" /* 5708 */;
import BottomSheetModal from "BottomSheetModal" /* 6939 */;
import ActionSheet2 from "ActionSheet" /* 7651 */;
import SortableGestureDetector from "SortableGestureDetector" /* 14915 */;
import react from "react" /* 19 */;
import Fragment from "Fragment" /* 21 */;
import createStyles_mod from "createStyles" /* 5186 */;
import size from "module_2" /* 2 */;

const require = globalThis.__r;
let dependencyMap;

let closure_4;
let hasOwnProperty;
let obj2;
let obj3;
({ jsx: closure_4, jsxs: hasOwnProperty } = Fragment);
let createStyles = createStyles_mod;
let obj = { content: obj2, description: obj3 };
obj2 = { paddingTop: nativeDefault.space.PX_8 };
createStyles = createStyles.createStyles;
obj3 = { marginBottom: nativeDefault.space.PX_12 };
let closure_6 = createStyles(obj);
const result = size.fileFinishedImporting("modules/user_profile/native/UserProfileReorderActionSheet.tsx");

export default function UserProfileReorderActionSheet(arg0) {
  let closure_2;
  let dismissAccessibilityLabel;
  let obj2;
  let onDragEnd;
  let renderDragPreview;
  let returnFocusRef;
  ({ children: require, returnFocusRef } = arg0);
  ({ dismissAccessibilityLabel, renderDragPreview, onDragEnd } = arg0);
  dependencyMap = closure_6();
  const bottom = returnFocusRef(1633)().bottom;
  const ref = bottom.useRef(undefined);
  const ref1 = bottom.useRef(undefined);
  let items = [returnFocusRef];
  const effect = bottom.useEffect(() => {
    let ref;
    return () => {
      const obj = require("react-native");
      const obj2 = { ref, delay: 100 };
      return obj.setAccessibilityFocus(obj2);
    };
  }, items);
  let obj = { scrollable: true, startExpanded: true, dismissAccessibilityLabel, simultaneousHandlers: ref, waitFor: ref1, children: closure_4(SortableGestureDetector.SortableGestureDetector, obj2) };
  const ActionSheet = ActionSheet2.ActionSheet;
  obj2 = {
    longPressGestureRef: ref,
    panGestureRef: ref1,
    gap: 16,
    listInsets: { top: 32, bottom: 64 },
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
      items = [closure_2.content, ];
      const obj2 = { paddingBottom: bottom };
      items[1] = obj2;
      const BottomSheetScrollView = BottomSheetModal.BottomSheetScrollView;
      const obj3 = { variant: "body-sm/medium", color: "text-subtle", style: closure_2.description, children: intl.string(intl2.t["S7X7/T"]) };
      const Text = Text_Text.Text;
      intl = intl2.intl;
      items1 = [React3(Text, obj3), require];
      return hasOwnProperty(BottomSheetScrollView, obj);
    }
  };
  return closure_4(ActionSheet, obj);
};
