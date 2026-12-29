// Module ID: 7394
// Function ID: 7395
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1662, 7386, 7163]

// Module 7394 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7163 */;
import module_1662 from "module_1662" /* 1662 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7386 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1662.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
