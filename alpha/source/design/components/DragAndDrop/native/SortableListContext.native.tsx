// Module ID: 14799
// Function ID: 14800
// Name: SortableListContext
// Dependencies: [19, 1082, 2]
// Exports: useSortableListContext

// Module 14799 (SortableListContext)
import Constants from "Constants" /* 1082 */;
import react from "react" /* 19 */;
import size from "module_2" /* 2 */;

const NOOP = Constants.NOOP;
const obj = { gestureState: "Array", dragRegion: "clearTimeout", dragSource: "metadata", dropTarget: "TypeError", dropPosition: "applicationId", isScrolling: "useMemo", scrollPosition: "t", handleGestureEndCleanup: NOOP, registerItem: NOOP, unregisterItem: NOOP };
const context = react.createContext(obj);
const result = size.fileFinishedImporting("design/components/DragAndDrop/native/SortableListContext.native.tsx");

export const INITIAL_GESTURE_STATE = { mode: null, initialX: 0, initialY: 0, absoluteX: 0, absoluteY: 0 };
export function useSortableListContext() {
  return react.useContext(context);
}
export const SortableListContext = context;
