// Module ID: 15873
// Function ID: 15874
// Name: useSheetDismissPointerEvents
// Dependencies: [7066, 7094, 1660, 2]
// Exports: default

// Module 15873 (useSheetDismissPointerEvents)
import _mod1660 from "module_1660" /* 1660 */;
import BottomSheetModal from "BottomSheetModal" /* 7066 */;
import size from "module_2" /* 2 */;

let closure_2 = { code: "(function useSheetDismissPointerEventsTsx1(){let[contentGestureState,workletStateActive,handleGestureState]=this.__closure;var _contentGestureState,_handleGestureState;const isDragging=((_contentGestureState=contentGestureState)===null||_contentGestureState===void 0?void 0:_contentGestureState.get())===workletStateActive||((_handleGestureState=handleGestureState)===null||_handleGestureState===void 0?void 0:_handleGestureState.get())===workletStateActive;return{pointerEvents:isDragging?'none':'box-none'};})" };
const result = size.fileFinishedImporting("modules/user_profile/native/useSheetDismissPointerEvents.tsx");

export default function useSheetDismissPointerEvents() {
  let tmp6;
  let tmp7;
  let tmp8;
  let tmp9;
  let obj = BottomSheetModal;
  const bottomSheetInternal = obj.useBottomSheetInternal(true);
  let prop;
  if (bottomSheetInternal != null) {
    prop = bottomSheetInternal.animatedContentGestureState;
  }
  let prop1;
  if (bottomSheetInternal != null) {
    prop1 = bottomSheetInternal.animatedHandleGestureState;
  }
  const ACTIVE = tmp(7094).State.ACTIVE;
  const items = [closure_2, prop, ACTIVE, prop1];
  let c0;
  let c1;
  let c2;
  [tmp6, tmp7, tmp8, tmp9] = items;
  function useSheetDismissPointerEventsTsx1() {
    let pointerEvents;
    let value;
    const obj = c0;
    if (c0 != null) {
      value = obj.get();
    }
    if (value === c1) {
      pointerEvents = "none";
    } else {
      let value2;
      const obj2 = c2;
      if (c2 != null) {
        value2 = obj2.get();
      }
      pointerEvents = "box-none";
    }
    return { pointerEvents };
  }
  const items1 = [tmp7, tmp8, tmp9];
  useSheetDismissPointerEventsTsx1.__closure = items1;
  useSheetDismissPointerEventsTsx1.__workletHash = 5436989139417;
  useSheetDismissPointerEventsTsx1.__initData = tmp6;
  const tmpResult = _mod1660;
  return tmpResult.useAnimatedStyle(useSheetDismissPointerEventsTsx1);
};
