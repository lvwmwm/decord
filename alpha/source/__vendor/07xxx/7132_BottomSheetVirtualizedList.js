// Module ID: 7132
// Function ID: 7133
// Name: BottomSheetVirtualizedList
// Dependencies: [19, 17, 1657, 7122, 6899]

// Module 7132 (BottomSheetVirtualizedList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6899 */;
import module_1657 from "module_1657" /* 1657 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7122 */;

const memo = react.memo;
const VirtualizedList = react_native.VirtualizedList;
const animatedComponent = module_1657.createAnimatedComponent(VirtualizedList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.VIRTUALIZEDLIST, animatedComponent));
memoResult.displayName = "BottomSheetVirtualizedList";

export default memoResult;
