// Module ID: 7170
// Function ID: 7171
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1658, 7162, 6939]

// Module 7170 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 6939 */;
import module_1658 from "module_1658" /* 1658 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7162 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1658.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
