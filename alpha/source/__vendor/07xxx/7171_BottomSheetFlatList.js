// Module ID: 7171
// Function ID: 7172
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1658, 7163, 6940]

// Module 7171 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6940 */;
import module_1658 from "module_1658" /* 1658 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7163 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1658.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
