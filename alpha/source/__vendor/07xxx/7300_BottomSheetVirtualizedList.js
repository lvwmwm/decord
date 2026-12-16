// Module ID: 7300
// Function ID: 7301
// Name: BottomSheetVirtualizedList
// Dependencies: [19, 17, 1660, 7290, 7067]

// Module 7300 (BottomSheetVirtualizedList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7067 */;
import module_1660 from "module_1660" /* 1660 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7290 */;

const memo = react.memo;
const VirtualizedList = react_native.VirtualizedList;
const animatedComponent = module_1660.createAnimatedComponent(VirtualizedList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.VIRTUALIZEDLIST, animatedComponent));
memoResult.displayName = "BottomSheetVirtualizedList";

export default memoResult;
