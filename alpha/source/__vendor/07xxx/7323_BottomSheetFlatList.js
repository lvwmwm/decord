// Module ID: 7323
// Function ID: 7324
// Name: BottomSheetFlatList
// Dependencies: [19, 17, 1661, 7315, 7092]

// Module 7323 (BottomSheetFlatList)
import react_native from "react-native" /* 17 */;
import react from "react" /* 19 */;
import GESTURE_SOURCE from "GESTURE_SOURCE" /* 7092 */;
import module_1661 from "module_1661" /* 1661 */;
import createBottomSheetScrollableComponent from "createBottomSheetScrollableComponent" /* 7315 */;

const memo = react.memo;
const FlatList = react_native.FlatList;
const animatedComponent = module_1661.createAnimatedComponent(FlatList);
const memoResult = memo(createBottomSheetScrollableComponent.createBottomSheetScrollableComponent(GESTURE_SOURCE.SCROLLABLE_TYPE.FLATLIST, animatedComponent));
memoResult.displayName = "BottomSheetFlatList";

export default memoResult;
