// Module ID: 14916
// Function ID: 14917
// Name: SortableHaptics
// Dependencies: [551, 5619, 2]
// Exports: dragAndDropHaptic, longPressHaptic

// Module 14916 (SortableHaptics)
import HapticUtils from "HapticUtils" /* 5619 */;
import debounce from "debounce" /* 551 */;
import size from "module_2" /* 2 */;

let closure_2 = debounce(HapticUtils.triggerHapticFeedback, 16);
let result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableHaptics.native.tsx");

export function longPressHaptic() {
  const obj = HapticUtils;
  const result = obj.triggerHapticFeedback(HapticUtils.HapticFeedbackTypes.IMPACT_MEDIUM);
}
export function dragAndDropHaptic(end) {
  if ("start" === end) {
    closure_2(HapticUtils.HapticFeedbackTypes.DRAG_AND_DROP_START);
    closure_2.flush();
  } else if ("move" === end) {
    closure_2(HapticUtils.HapticFeedbackTypes.DRAG_AND_DROP_MOVE);
  } else if ("end" === end) {
    closure_2(HapticUtils.HapticFeedbackTypes.DRAG_AND_DROP_END);
    closure_2.flush();
  }
}
